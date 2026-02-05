"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  IcosahedronGeometry,
  OctahedronGeometry,
  NormalBlending,
  Points,
  PointsMaterial,
  RingGeometry,
  TorusKnotGeometry,
  Vector3
} from "three";

import { useTheme } from "next-themes";

import { useScroll } from "@/components/scroll/ScrollContext";
import { SECTION_MODELS, type SectionModelId } from "@/lib/three/model-config";

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function pointify(source: BufferGeometry, count: number) {
  const base = source.index ? source.toNonIndexed() : source.clone();
  const pos = base.getAttribute("position");
  const total = pos.count;
  const out = new Float32Array(count * 3);
  const tmp = new Vector3();

  for (let i = 0; i < count; i++) {
    const idx = Math.floor(Math.random() * total);
    tmp.fromBufferAttribute(pos, idx);
    const jitter = 0.012 * (Math.random() - 0.5);
    out[i * 3 + 0] = tmp.x + jitter;
    out[i * 3 + 1] = tmp.y + jitter;
    out[i * 3 + 2] = tmp.z + jitter;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(out, 3));
  geometry.computeBoundingSphere();
  base.dispose();
  return geometry;
}

function createProceduralModel(id: SectionModelId) {
  const model = SECTION_MODELS[id];

  let meshGeometry: BufferGeometry;
  switch (id) {
    case "intro":
      meshGeometry = new IcosahedronGeometry(1.05, 5);
      break;
    case "custom-software":
      meshGeometry = new TorusKnotGeometry(0.88, 0.3, 240, 20);
      break;
    case "consulting":
      meshGeometry = new OctahedronGeometry(1.15, 4);
      break;
    case "case-studies":
      meshGeometry = new BoxGeometry(1.35, 1.0, 1.35, 14, 10, 14);
      break;
    case "contact":
      meshGeometry = new RingGeometry(0.55, 1.25, 120, 6);
      break;
    default:
      meshGeometry = new IcosahedronGeometry(1, 4);
  }

  return pointify(meshGeometry, model.points);
}

function getActiveSectionFromRanges({
  scrollY,
  orderedIds,
  ranges
}: {
  scrollY: number;
  orderedIds: string[];
  ranges: Record<string, { start: number; end: number }>;
}) {
  const hasValidRanges = orderedIds.some((id) => {
    const r = ranges[id];
    return r && r.end > r.start;
  });

  if (!hasValidRanges) return { index: 0, t: 0 };

  for (let i = 0; i < orderedIds.length; i++) {
    const id = orderedIds[i];
    const r = ranges[id];
    if (!r) continue;
    if (r.end <= r.start) continue;
    if (scrollY >= r.start && scrollY < r.end) {
      const t = r.end > r.start ? (scrollY - r.start) / (r.end - r.start) : 0;
      return { index: i, t: clamp01(t) };
    }
  }

  if (orderedIds.length === 0) return { index: 0, t: 0 };
  return { index: orderedIds.length - 1, t: 1 };
}

export default function PointCloudScene() {
  const { camera } = useThree();
  const { resolvedTheme } = useTheme();
  const { scrollY, sections, sectionRanges } = useScroll();
  const isDark = resolvedTheme === "dark";

  const [colors, setColors] = useState(() => ({
    foreground: new Color("#1a1a1a"),
    highlight: new Color("#c4561a")
  }));

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const fg = styles.getPropertyValue("--foreground").trim();
    const hl = styles.getPropertyValue("--highlight").trim();

    setColors((prev) => ({
      ...prev,
      foreground: new Color(fg || prev.foreground.getStyle()),
      highlight: new Color(hl || prev.highlight.getStyle())
    }));
  }, [resolvedTheme]);

  const orderedIds = useMemo(() => sections.map((s) => s.id), [sections]);
  const modelIds = useMemo(
    () =>
      orderedIds.filter((id): id is SectionModelId =>
        Object.prototype.hasOwnProperty.call(SECTION_MODELS, id)
      ),
    [orderedIds]
  );

  const geometries = useMemo(() => {
    const map = new Map<SectionModelId, BufferGeometry>();
    for (const id of Object.keys(SECTION_MODELS) as SectionModelId[]) {
      map.set(id, createProceduralModel(id));
    }
    return map;
  }, []);

  useEffect(() => {
    return () => {
      geometries.forEach((geometry) => geometry.dispose());
    };
  }, [geometries]);

  const pointsARef = useRef<Points | null>(null);
  const pointsBRef = useRef<Points | null>(null);
  const matARef = useRef<PointsMaterial | null>(null);
  const matBRef = useRef<PointsMaterial | null>(null);
  const cameraPosRef = useRef(new Vector3());
  const cameraLookRef = useRef(new Vector3());

  const cameraTargets = useMemo(() => {
    const targets = new Map<
      SectionModelId,
      { position: Vector3; lookAt: Vector3 }
    >();
    for (const id of Object.keys(SECTION_MODELS) as SectionModelId[]) {
      const cfg = SECTION_MODELS[id];
      targets.set(id, {
        position: new Vector3(...cfg.camera.position),
        lookAt: new Vector3(...cfg.camera.lookAt)
      });
    }
    return targets;
  }, []);

  const active = useMemo(() => {
    if (modelIds.length === 0) return { a: "intro" as const, b: "intro" as const, mix: 0 };
    const { index, t } = getActiveSectionFromRanges({
      scrollY,
      orderedIds: modelIds,
      ranges: sectionRanges
    });
    const a = modelIds[index] ?? ("intro" as const);
    const b = modelIds[Math.min(index + 1, modelIds.length - 1)] ?? a;
    const mix = a === b ? 0 : smoothstep(0.62, 1, t);
    return { a, b, mix };
  }, [modelIds, scrollY, sectionRanges]);

  useFrame(() => {
    const aTarget = cameraTargets.get(active.a);
    const bTarget = cameraTargets.get(active.b);
    if (!aTarget || !bTarget) return;

    cameraPosRef.current.copy(aTarget.position).lerp(bTarget.position, active.mix);
    cameraLookRef.current.copy(aTarget.lookAt).lerp(bTarget.lookAt, active.mix);

    camera.position.lerp(cameraPosRef.current, 0.08);
    camera.lookAt(cameraLookRef.current);

    const baseOpacity = isDark ? 0.66 : 0.42;
    if (matARef.current) matARef.current.opacity = baseOpacity * (1 - active.mix);
    if (matBRef.current) matBRef.current.opacity = baseOpacity * active.mix;

    if (pointsARef.current) pointsARef.current.rotation.y += 0.0012;
    if (pointsBRef.current) pointsBRef.current.rotation.y -= 0.001;
  });

  const aGeo = geometries.get(active.a) ?? geometries.get("intro");
  const bGeo = geometries.get(active.b) ?? geometries.get("intro");

  return (
    <>
      <points
        ref={pointsARef}
        geometry={aGeo}
        frustumCulled={false}
      >
        <pointsMaterial
          ref={matARef}
          transparent
          depthWrite={false}
          blending={isDark ? AdditiveBlending : NormalBlending}
          size={0.012}
          color={colors.foreground}
          opacity={0.62}
          sizeAttenuation
        />
      </points>

      <points
        ref={pointsBRef}
        geometry={bGeo}
        frustumCulled={false}
      >
        <pointsMaterial
          ref={matBRef}
          transparent
          depthWrite={false}
          blending={isDark ? AdditiveBlending : NormalBlending}
          size={0.012}
          color={colors.foreground}
          opacity={0}
          sizeAttenuation
        />
      </points>
    </>
  );
}

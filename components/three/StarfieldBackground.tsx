"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  MathUtils,
  NormalBlending,
  Points,
  PointsMaterial
} from "three";

import type { ThemePreset } from "@/lib/three/theme-presets";
import { getScrollMotion } from "@/lib/scroll/scroll-motion-store";

interface StarfieldBackgroundProps {
  settings: ThemePreset["starfield"];
  darkTheme: boolean;
  reducedMotion?: boolean;
}

function generateStarfield(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const opacities = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = radius * (0.4 + Math.random() * 0.6);

    positions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    sizes[i] = 0.002 + Math.random() * 0.006;
    opacities[i] = 0.3 + Math.random() * 0.5;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("size", new Float32BufferAttribute(sizes, 1));
  geometry.setAttribute("opacity", new Float32BufferAttribute(opacities, 1));
  geometry.computeBoundingSphere();

  return geometry;
}

export default function StarfieldBackground({
  settings,
  darkTheme,
  reducedMotion = false
}: StarfieldBackgroundProps) {
  const pointsRef = useRef<Points | null>(null);
  const materialRef = useRef<PointsMaterial | null>(null);
  const progressRef = useRef(0);
  const targetColorRef = useRef(new Color(settings.color));
  const targetOpacityRef = useRef(settings.opacity);

  const geometry = useMemo(
    () => generateStarfield(settings.count, settings.radius),
    [settings.count, settings.radius]
  );

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useEffect(() => {
    targetColorRef.current.set(settings.color);
    targetOpacityRef.current = settings.opacity;
  }, [settings.color, settings.opacity]);

  useFrame((_, delta) => {
    if (!pointsRef.current || !materialRef.current) return;

    const damping = reducedMotion ? 1 : 1 - Math.exp(-5.4 * delta);
    materialRef.current.color.lerp(targetColorRef.current, damping);
    materialRef.current.opacity = MathUtils.lerp(
      materialRef.current.opacity,
      targetOpacityRef.current,
      damping
    );

    if (reducedMotion) return;

    const { progress } = getScrollMotion();
    progressRef.current = MathUtils.lerp(
      progressRef.current,
      progress,
      1 - Math.exp(-5.8 * delta)
    );

    pointsRef.current.rotation.y = progressRef.current * (0.11 * settings.drift);
    pointsRef.current.rotation.x = progressRef.current * (0.05 * settings.drift);
    pointsRef.current.rotation.z += 0.00006 * settings.drift;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        blending={darkTheme ? AdditiveBlending : NormalBlending}
        size={0.015}
        color={settings.color}
        opacity={settings.opacity}
        sizeAttenuation
      />
    </points>
  );
}

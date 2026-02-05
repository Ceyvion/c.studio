"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, SelectiveBloom } from "@react-three/postprocessing";
import { useTheme } from "next-themes";
import { AmbientLight, Color, DirectionalLight, MathUtils, Object3D, Vector3 } from "three";

import HumanoidPointCloud from "@/components/three/HumanoidPointCloud";
import PointCloudScene from "@/components/three/PointCloudScene";
import StarfieldBackground from "@/components/three/StarfieldBackground";
import { getDeviceTier, type DeviceTier } from "@/lib/perf/device-tier";
import { getThemePreset, type ThemePreset, type ThemeName } from "@/lib/three/theme-presets";

function ThemeLerpController({
  preset,
  reducedMotion,
  ambientLightRef,
  keyLightRef,
  fillLightRef,
  rimLightRef,
  bloomRef
}: {
  preset: ThemePreset;
  reducedMotion: boolean;
  ambientLightRef: MutableRefObject<AmbientLight>;
  keyLightRef: MutableRefObject<DirectionalLight>;
  fillLightRef: MutableRefObject<DirectionalLight>;
  rimLightRef: MutableRefObject<DirectionalLight>;
  bloomRef: MutableRefObject<any>;
}) {
  const targetRef = useRef(preset);
  const keyColorRef = useRef(new Color(preset.lights.key.color));
  const fillColorRef = useRef(new Color(preset.lights.fill.color));
  const rimColorRef = useRef(new Color(preset.lights.rim.color));
  const keyPosRef = useRef(new Vector3(...preset.lights.key.position));
  const fillPosRef = useRef(new Vector3(...preset.lights.fill.position));
  const rimPosRef = useRef(new Vector3(...preset.lights.rim.position));

  useEffect(() => {
    targetRef.current = preset;
    keyColorRef.current.set(preset.lights.key.color);
    fillColorRef.current.set(preset.lights.fill.color);
    rimColorRef.current.set(preset.lights.rim.color);
    keyPosRef.current.set(...preset.lights.key.position);
    fillPosRef.current.set(...preset.lights.fill.position);
    rimPosRef.current.set(...preset.lights.rim.position);
  }, [preset]);

  useFrame((_, delta) => {
    const damping = reducedMotion ? 1 : 1 - Math.exp(-6 * delta);
    const target = targetRef.current;

    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = MathUtils.lerp(
        ambientLightRef.current.intensity,
        target.lights.ambient,
        damping
      );
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = MathUtils.lerp(
        keyLightRef.current.intensity,
        target.lights.key.intensity,
        damping
      );
      keyLightRef.current.color.lerp(keyColorRef.current, damping);
      keyLightRef.current.position.lerp(keyPosRef.current, damping);
    }

    if (fillLightRef.current) {
      fillLightRef.current.intensity = MathUtils.lerp(
        fillLightRef.current.intensity,
        target.lights.fill.intensity,
        damping
      );
      fillLightRef.current.color.lerp(fillColorRef.current, damping);
      fillLightRef.current.position.lerp(fillPosRef.current, damping);
    }

    if (rimLightRef.current) {
      rimLightRef.current.intensity = MathUtils.lerp(
        rimLightRef.current.intensity,
        target.lights.rim.intensity,
        damping
      );
      rimLightRef.current.color.lerp(rimColorRef.current, damping);
      rimLightRef.current.position.lerp(rimPosRef.current, damping);
    }

    if (bloomRef.current) {
      bloomRef.current.intensity = MathUtils.lerp(
        bloomRef.current.intensity,
        target.bloom.intensity,
        damping
      );
      bloomRef.current.luminanceThreshold = MathUtils.lerp(
        bloomRef.current.luminanceThreshold,
        target.bloom.luminanceThreshold,
        damping
      );
      bloomRef.current.luminanceSmoothing = MathUtils.lerp(
        bloomRef.current.luminanceSmoothing,
        target.bloom.luminanceSmoothing,
        damping
      );
      bloomRef.current.radius = MathUtils.lerp(
        bloomRef.current.radius,
        target.bloom.radius,
        damping
      );
    }
  });

  return null;
}

export default function CanvasOverlay() {
  const { resolvedTheme } = useTheme();

  const [deviceTier, setDeviceTier] = useState<DeviceTier>("balanced");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [bloomSelection, setBloomSelection] = useState<Object3D[]>([]);

  const ambientLightRef = useRef<AmbientLight>(null!);
  const keyLightRef = useRef<DirectionalLight>(null!);
  const fillLightRef = useRef<DirectionalLight>(null!);
  const rimLightRef = useRef<DirectionalLight>(null!);
  const bloomRef = useRef<any>(null);

  useEffect(() => {
    setDeviceTier(getDeviceTier());

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const themeName: ThemeName = resolvedTheme === "light" ? "light" : "dark";
  const preset = useMemo(
    () => getThemePreset(themeName, deviceTier, reducedMotion),
    [themeName, deviceTier, reducedMotion]
  );

  const enableBloom = !reducedMotion && deviceTier !== "low";

  const dpr: [number, number] = useMemo(() => {
    if (reducedMotion || deviceTier === "low") return [1, 1];
    if (deviceTier === "balanced") return [1, 1.2];
    return [1, 1.35];
  }, [deviceTier, reducedMotion]);

  const handleBloomTargetsChange = useCallback((targets: Object3D[]) => {
    setBloomSelection(targets);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <Canvas
        dpr={dpr}
        camera={{ fov: 34, near: 0.1, far: 100, position: [0, 1.2, 2.02] }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight
          ref={ambientLightRef}
          intensity={preset.lights.ambient}
          color={preset.lights.key.color}
        />
        <directionalLight
          ref={keyLightRef}
          position={preset.lights.key.position}
          intensity={preset.lights.key.intensity}
          color={preset.lights.key.color}
        />
        <directionalLight
          ref={fillLightRef}
          position={preset.lights.fill.position}
          intensity={preset.lights.fill.intensity}
          color={preset.lights.fill.color}
        />
        <directionalLight
          ref={rimLightRef}
          position={preset.lights.rim.position}
          intensity={preset.lights.rim.intensity}
          color={preset.lights.rim.color}
        />

        <ThemeLerpController
          preset={preset}
          reducedMotion={reducedMotion}
          ambientLightRef={ambientLightRef}
          keyLightRef={keyLightRef}
          fillLightRef={fillLightRef}
          rimLightRef={rimLightRef}
          bloomRef={bloomRef}
        />

        <Suspense fallback={null}>
          <StarfieldBackground
            settings={preset.starfield}
            reducedMotion={reducedMotion}
            darkTheme={themeName === "dark"}
          />
          <PointCloudScene reducedMotion={reducedMotion} />
          <HumanoidPointCloud
            pointCount={preset.pointCount}
            position={[0, -1.08, -0.02]}
            darkTheme={themeName === "dark"}
            reducedMotion={reducedMotion}
            preset={preset}
            onBloomTargetsChange={handleBloomTargetsChange}
          />
        </Suspense>

        {enableBloom ? (
          <EffectComposer multisampling={0}>
            <SelectiveBloom
              ref={bloomRef}
              selection={bloomSelection}
              lights={[keyLightRef, fillLightRef, rimLightRef]}
              intensity={preset.bloom.intensity}
              luminanceThreshold={preset.bloom.luminanceThreshold}
              luminanceSmoothing={preset.bloom.luminanceSmoothing}
              mipmapBlur
              radius={preset.bloom.radius}
            />
          </EffectComposer>
        ) : null}
      </Canvas>
    </div>
  );
}

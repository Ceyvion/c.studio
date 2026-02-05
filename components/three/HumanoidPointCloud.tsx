"use client";

import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  Color,
  Group,
  MathUtils,
  NormalBlending,
  Object3D,
  Points,
  ShaderMaterial,
  Vector3
} from "three";

import { getScrollMotion } from "@/lib/scroll/scroll-motion-store";
import { createHumanoidPointCloudFromObject } from "@/lib/three/humanoid-geometry";
import type { ThemePreset } from "@/lib/three/theme-presets";

interface HumanoidPointCloudProps {
  pointCount?: number;
  position?: [number, number, number];
  animate?: boolean;
  darkTheme: boolean;
  reducedMotion?: boolean;
  preset: ThemePreset;
  onBloomTargetsChange?: (targets: Object3D[]) => void;
}

const VERTEX_SHADER = `
uniform float uTime;
uniform float uBaseSize;

attribute float aSize;
attribute float aPhase;

varying float vFresnel;
varying float vTwinkle;

void main() {
  vec3 displaced = position + normal * sin(uTime * 1.12 + aPhase + position.y * 2.25) * 0.0042;
  displaced.x += sin(uTime * 0.52 + aPhase * 0.7 + position.y * 1.35) * 0.0018;

  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);

  vec3 viewNormal = normalize(normalMatrix * normal);
  vec3 viewDir = normalize(-mvPosition.xyz);
  vFresnel = pow(1.0 - max(dot(viewNormal, viewDir), 0.0), 1.75);
  vTwinkle = 0.58 + 0.42 * sin(uTime * 0.9 + aPhase);

  float pointSize = uBaseSize * aSize * (240.0 / -mvPosition.z);
  gl_PointSize = clamp(pointSize, 1.2, 12.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

const FRAGMENT_SHADER = `
uniform vec3 uColor;
uniform vec3 uHighlight;
uniform float uOpacity;
uniform float uBloomBoost;

varying float vFresnel;
varying float vTwinkle;

void main() {
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float radius = dot(uv, uv);
  if (radius > 1.0) discard;

  float edge = smoothstep(1.0, 0.0, radius);
  float core = smoothstep(0.42, 0.0, radius);
  float bloom = pow(edge, 1.28) * (0.45 + 0.55 * core);

  vec3 base = mix(uColor, uHighlight, min(1.0, vFresnel * 0.75 + core * 0.35));
  vec3 color = base * (1.0 + bloom * uBloomBoost);
  float alpha = uOpacity * edge * (0.7 + 0.3 * vTwinkle);

  gl_FragColor = vec4(color, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export default function HumanoidPointCloud({
  pointCount = 3800,
  position = [0, -1.08, -0.02],
  animate = true,
  darkTheme,
  reducedMotion = false,
  preset,
  onBloomTargetsChange
}: HumanoidPointCloudProps) {
  const gltf = useGLTF("/models/cesium-man.glb");

  const groupRef = useRef<Group | null>(null);
  const corePointsRef = useRef<Points | null>(null);
  const glowPointsRef = useRef<Points | null>(null);
  const coreMaterialRef = useRef<ShaderMaterial | null>(null);
  const glowMaterialRef = useRef<ShaderMaterial | null>(null);
  const timeRef = useRef(0);
  const targetPosRef = useRef(new Vector3(...position));
  const smoothedProgressRef = useRef(0);

  const coreTargetRef = useRef({
    baseSize: preset.humanoid.coreBaseSize,
    opacity: preset.humanoid.coreOpacity,
    bloomBoost: preset.humanoid.coreBloomBoost
  });
  const glowTargetRef = useRef({
    baseSize: preset.humanoid.glowBaseSize,
    opacity: preset.humanoid.glowOpacity,
    bloomBoost: preset.humanoid.glowBloomBoost
  });

  const coreColorTargetRef = useRef(new Color("#e7edf7"));
  const coreHighlightTargetRef = useRef(new Color("#8fb7ff"));
  const glowColorTargetRef = useRef(new Color("#8fb7ff"));
  const glowHighlightTargetRef = useRef(new Color("#f3f7ff"));

  const geometry = useMemo(
    () =>
      createHumanoidPointCloudFromObject(gltf.scene, pointCount, {
        jitter: 0.003,
        targetHeight: 2.42
      }),
    [gltf.scene, pointCount]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBaseSize: { value: preset.humanoid.coreBaseSize },
      uColor: { value: new Color("#e7edf7") },
      uHighlight: { value: new Color("#8fb7ff") },
      uOpacity: { value: preset.humanoid.coreOpacity },
      uBloomBoost: { value: preset.humanoid.coreBloomBoost }
    }),
    [preset.humanoid.coreBaseSize, preset.humanoid.coreOpacity, preset.humanoid.coreBloomBoost]
  );

  const glowUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBaseSize: { value: preset.humanoid.glowBaseSize },
      uColor: { value: new Color("#8fb7ff") },
      uHighlight: { value: new Color("#f3f7ff") },
      uOpacity: { value: preset.humanoid.glowOpacity },
      uBloomBoost: { value: preset.humanoid.glowBloomBoost }
    }),
    [preset.humanoid.glowBaseSize, preset.humanoid.glowOpacity, preset.humanoid.glowBloomBoost]
  );

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const foreground = styles.getPropertyValue("--foreground").trim() || "#e7edf7";
    const highlight = styles.getPropertyValue("--highlight").trim() || "#8fb7ff";

    coreTargetRef.current = {
      baseSize: preset.humanoid.coreBaseSize,
      opacity: preset.humanoid.coreOpacity,
      bloomBoost: preset.humanoid.coreBloomBoost
    };
    glowTargetRef.current = {
      baseSize: preset.humanoid.glowBaseSize,
      opacity: preset.humanoid.glowOpacity,
      bloomBoost: preset.humanoid.glowBloomBoost
    };

    coreColorTargetRef.current.set(foreground);
    coreHighlightTargetRef.current.set(highlight);
    glowColorTargetRef.current.set(highlight);
    glowHighlightTargetRef.current.set(darkTheme ? "#f3f7ff" : foreground);
  }, [preset, darkTheme]);

  useEffect(() => {
    if (!onBloomTargetsChange) return;

    const targets: Object3D[] = [];
    if (corePointsRef.current) targets.push(corePointsRef.current);
    if (glowPointsRef.current) targets.push(glowPointsRef.current);

    onBloomTargetsChange(targets);
    return () => onBloomTargetsChange([]);
  }, [onBloomTargetsChange, geometry]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const damping = reducedMotion ? 1 : 1 - Math.exp(-6.2 * delta);

    coreUniforms.uBaseSize.value = MathUtils.lerp(
      coreUniforms.uBaseSize.value,
      coreTargetRef.current.baseSize,
      damping
    );
    coreUniforms.uOpacity.value = MathUtils.lerp(
      coreUniforms.uOpacity.value,
      coreTargetRef.current.opacity,
      damping
    );
    coreUniforms.uBloomBoost.value = MathUtils.lerp(
      coreUniforms.uBloomBoost.value,
      coreTargetRef.current.bloomBoost,
      damping
    );

    glowUniforms.uBaseSize.value = MathUtils.lerp(
      glowUniforms.uBaseSize.value,
      glowTargetRef.current.baseSize,
      damping
    );
    glowUniforms.uOpacity.value = MathUtils.lerp(
      glowUniforms.uOpacity.value,
      glowTargetRef.current.opacity,
      damping
    );
    glowUniforms.uBloomBoost.value = MathUtils.lerp(
      glowUniforms.uBloomBoost.value,
      glowTargetRef.current.bloomBoost,
      damping
    );

    coreUniforms.uColor.value.lerp(coreColorTargetRef.current, damping);
    coreUniforms.uHighlight.value.lerp(coreHighlightTargetRef.current, damping);
    glowUniforms.uColor.value.lerp(glowColorTargetRef.current, damping);
    glowUniforms.uHighlight.value.lerp(glowHighlightTargetRef.current, damping);

    if (reducedMotion) {
      coreUniforms.uTime.value = 0;
      glowUniforms.uTime.value = 0;
      groupRef.current.position.set(position[0], position[1], position[2]);
      groupRef.current.rotation.set(0, -0.02, 0);
      groupRef.current.scale.setScalar(0.94);
      return;
    }

    const motion = getScrollMotion();
    const progress = MathUtils.clamp(motion.progress, 0, 1);
    smoothedProgressRef.current = MathUtils.lerp(
      smoothedProgressRef.current,
      progress,
      1 - Math.exp(-5.4 * delta)
    );

    const slide = MathUtils.smoothstep(smoothedProgressRef.current, 0.02, 0.4);
    const settle = MathUtils.smoothstep(smoothedProgressRef.current, 0.4, 0.92);

    timeRef.current += delta;
    coreUniforms.uTime.value = timeRef.current;
    glowUniforms.uTime.value = timeRef.current;

    targetPosRef.current.set(
      position[0] + slide * 1.12 + settle * 0.34,
      position[1] - slide * 0.08 - settle * 0.06,
      position[2] - slide * 0.1 - settle * 0.05
    );

    groupRef.current.position.lerp(targetPosRef.current, damping);

    if (!animate) return;

    const breathe = 1 + Math.sin(timeRef.current * 0.8) * 0.012;
    const travelScale = 1 - slide * 0.11 - settle * 0.05;
    groupRef.current.scale.setScalar(Math.max(0.82, breathe * travelScale));

    const targetYRot = -0.04 + slide * 0.24 + settle * 0.09;
    groupRef.current.rotation.y = MathUtils.lerp(
      groupRef.current.rotation.y,
      targetYRot,
      damping * 0.9
    );
    groupRef.current.rotation.x =
      Math.sin(timeRef.current * 0.22) * 0.03 + slide * 0.05 + settle * 0.015;
  });

  return (
    <group ref={groupRef} position={position}>
      <points ref={corePointsRef} geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={coreMaterialRef}
          transparent
          depthWrite={false}
          blending={darkTheme ? AdditiveBlending : NormalBlending}
          uniforms={coreUniforms}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
        />
      </points>

      <points
        ref={glowPointsRef}
        geometry={geometry}
        frustumCulled={false}
        scale={[1.01, 1.01, 1.01]}
      >
        <shaderMaterial
          ref={glowMaterialRef}
          transparent
          depthWrite={false}
          blending={darkTheme ? AdditiveBlending : NormalBlending}
          uniforms={glowUniforms}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
        />
      </points>
    </group>
  );
}

useGLTF.preload("/models/cesium-man.glb");

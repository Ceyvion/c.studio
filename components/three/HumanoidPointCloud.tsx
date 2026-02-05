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
import { useTheme } from "next-themes";

import { getScrollMotion } from "@/lib/scroll/scroll-motion-store";
import { createHumanoidPointCloudFromObject } from "@/lib/three/humanoid-geometry";

interface HumanoidPointCloudProps {
  pointCount?: number;
  position?: [number, number, number];
  animate?: boolean;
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
  onBloomTargetsChange
}: HumanoidPointCloudProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const gltf = useGLTF("/models/cesium-man.glb");

  const groupRef = useRef<Group | null>(null);
  const corePointsRef = useRef<Points | null>(null);
  const glowPointsRef = useRef<Points | null>(null);
  const coreMaterialRef = useRef<ShaderMaterial | null>(null);
  const glowMaterialRef = useRef<ShaderMaterial | null>(null);
  const timeRef = useRef(0);
  const targetPosRef = useRef(new Vector3(...position));
  const smoothedProgressRef = useRef(0);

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
      uBaseSize: { value: 0.088 },
      uColor: { value: new Color("#2a2a2a") },
      uHighlight: { value: new Color("#c4561a") },
      uOpacity: { value: 0.62 },
      uBloomBoost: { value: 1.15 }
    }),
    []
  );

  const glowUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBaseSize: { value: 0.13 },
      uColor: { value: new Color("#c4561a") },
      uHighlight: { value: new Color("#f5f2eb") },
      uOpacity: { value: 0.18 },
      uBloomBoost: { value: 1.9 }
    }),
    []
  );

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const foreground = styles.getPropertyValue("--foreground").trim() || "#1a1a1a";
    const highlight = styles.getPropertyValue("--highlight").trim() || "#c4561a";

    coreUniforms.uColor.value.set(foreground);
    coreUniforms.uHighlight.value.set(highlight);
    coreUniforms.uOpacity.value = isDark ? 0.9 : 0.64;
    coreUniforms.uBloomBoost.value = isDark ? 1.42 : 1.05;

    glowUniforms.uColor.value.set(highlight);
    glowUniforms.uHighlight.value.set(foreground);
    glowUniforms.uOpacity.value = isDark ? 0.35 : 0.18;
    glowUniforms.uBloomBoost.value = isDark ? 2.18 : 1.3;
  }, [resolvedTheme, isDark, coreUniforms, glowUniforms]);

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

    const motion = getScrollMotion();
    const progress = MathUtils.clamp(motion.progress, 0, 1);
    smoothedProgressRef.current = MathUtils.lerp(
      smoothedProgressRef.current,
      progress,
      1 - Math.exp(-5.4 * delta)
    );

    const slide = MathUtils.smoothstep(smoothedProgressRef.current, 0.02, 0.4);
    const settle = MathUtils.smoothstep(smoothedProgressRef.current, 0.4, 0.92);
    const damping = 1 - Math.exp(-6.2 * delta);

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
          blending={isDark ? AdditiveBlending : NormalBlending}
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
          blending={isDark ? AdditiveBlending : NormalBlending}
          uniforms={glowUniforms}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
        />
      </points>
    </group>
  );
}

useGLTF.preload("/models/cesium-man.glb");

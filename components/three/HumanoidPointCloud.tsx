"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  Color,
  Group,
  NormalBlending,
  ShaderMaterial
} from "three";
import { useTheme } from "next-themes";

import { createHumanoidPointCloud } from "@/lib/three/humanoid-geometry";

interface HumanoidPointCloudProps {
  pointCount?: number;
  position?: [number, number, number];
  animate?: boolean;
}

const VERTEX_SHADER = `
uniform float uTime;
uniform float uBaseSize;

attribute float aSize;
attribute float aPhase;

varying float vFresnel;
varying float vTwinkle;

void main() {
  vec3 displaced = position + normal * sin(uTime * 1.2 + aPhase + position.y * 2.8) * 0.0035;
  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);

  vec3 viewNormal = normalize(normalMatrix * normal);
  vec3 viewDir = normalize(-mvPosition.xyz);
  vFresnel = pow(1.0 - max(dot(viewNormal, viewDir), 0.0), 1.7);
  vTwinkle = 0.6 + 0.4 * sin(uTime * 0.85 + aPhase);

  float pointSize = uBaseSize * aSize * (250.0 / -mvPosition.z);
  gl_PointSize = clamp(pointSize, 1.4, 11.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

const FRAGMENT_SHADER = `
uniform vec3 uColor;
uniform vec3 uHighlight;
uniform float uOpacity;

varying float vFresnel;
varying float vTwinkle;

void main() {
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float radius = dot(uv, uv);
  if (radius > 1.0) discard;

  float edge = smoothstep(1.0, 0.0, radius);
  float core = smoothstep(0.42, 0.0, radius);

  vec3 color = mix(uColor, uHighlight, min(1.0, vFresnel * 0.72 + core * 0.28));
  float alpha = uOpacity * edge * (0.72 + 0.28 * vTwinkle);

  gl_FragColor = vec4(color, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export default function HumanoidPointCloud({
  pointCount = 2500,
  position = [1.6, -0.85, 0],
  animate = true
}: HumanoidPointCloudProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const groupRef = useRef<Group | null>(null);
  const coreMaterialRef = useRef<ShaderMaterial | null>(null);
  const glowMaterialRef = useRef<ShaderMaterial | null>(null);
  const timeRef = useRef(0);

  const geometry = useMemo(
    () => createHumanoidPointCloud(pointCount),
    [pointCount]
  );

  // Cleanup geometry on unmount
  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBaseSize: { value: 0.09 },
      uColor: { value: new Color("#2a2a2a") },
      uHighlight: { value: new Color("#c4561a") },
      uOpacity: { value: 0.62 }
    }),
    []
  );

  const glowUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBaseSize: { value: 0.14 },
      uColor: { value: new Color("#c4561a") },
      uHighlight: { value: new Color("#f5f2eb") },
      uOpacity: { value: 0.16 }
    }),
    []
  );

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const foreground = styles.getPropertyValue("--foreground").trim() || "#1a1a1a";
    const highlight = styles.getPropertyValue("--highlight").trim() || "#c4561a";

    coreUniforms.uColor.value.set(foreground);
    coreUniforms.uHighlight.value.set(highlight);
    coreUniforms.uOpacity.value = isDark ? 0.86 : 0.62;

    glowUniforms.uColor.value.set(highlight);
    glowUniforms.uHighlight.value.set(foreground);
    glowUniforms.uOpacity.value = isDark ? 0.3 : 0.15;
  }, [resolvedTheme, isDark, coreUniforms, glowUniforms]);

  useFrame((_, delta) => {
    if (!animate) return;

    timeRef.current += delta;
    coreUniforms.uTime.value = timeRef.current;
    glowUniforms.uTime.value = timeRef.current;

    if (!groupRef.current) return;

    const breathe = 1 + Math.sin(timeRef.current * 0.8) * 0.015;
    groupRef.current.scale.setScalar(breathe);
    groupRef.current.rotation.y += delta * 0.075;
    groupRef.current.rotation.x = Math.sin(timeRef.current * 0.22) * 0.04;
  });

  return (
    <group ref={groupRef} position={position}>
      <points geometry={geometry} frustumCulled={false}>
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

      <points geometry={geometry} frustumCulled={false} scale={[1.01, 1.01, 1.01]}>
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

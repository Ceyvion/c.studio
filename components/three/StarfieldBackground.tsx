"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  NormalBlending,
  Points,
  PointsMaterial
} from "three";
import { useTheme } from "next-themes";

import { useScroll } from "@/components/scroll/ScrollContext";

interface StarfieldBackgroundProps {
  starCount?: number;
  radius?: number;
}

function generateStarfield(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const opacities = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    // Spherical distribution for natural star placement
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = radius * (0.4 + Math.random() * 0.6); // Vary distance for depth

    positions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    // Vary sizes for depth perception (smaller = farther)
    sizes[i] = 0.002 + Math.random() * 0.006;

    // Vary brightness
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
  starCount = 1100,
  radius = 12
}: StarfieldBackgroundProps) {
  const { resolvedTheme } = useTheme();
  const { scrollProgress } = useScroll();
  const isDark = resolvedTheme === "dark";

  const pointsRef = useRef<Points | null>(null);
  const materialRef = useRef<PointsMaterial | null>(null);

  const geometry = useMemo(
    () => generateStarfield(starCount, radius),
    [starCount, radius]
  );

  const starColor = useMemo(() => {
    return isDark ? new Color("#f5f2eb") : new Color("#3a3a3a");
  }, [isDark]);

  useFrame(() => {
    if (!pointsRef.current) return;

    // Subtle parallax rotation based on scroll
    pointsRef.current.rotation.y = scrollProgress * 0.12;
    pointsRef.current.rotation.x = scrollProgress * 0.06;

    // Very slow ambient rotation
    pointsRef.current.rotation.z += 0.00008;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        blending={isDark ? AdditiveBlending : NormalBlending}
        size={0.015}
        color={starColor}
        opacity={isDark ? 0.7 : 0.35}
        sizeAttenuation
      />
    </points>
  );
}

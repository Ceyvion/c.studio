"use client";

import { Suspense, useCallback, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, SelectiveBloom } from "@react-three/postprocessing";
import { DirectionalLight, Object3D } from "three";

import HumanoidPointCloud from "@/components/three/HumanoidPointCloud";
import PointCloudScene from "@/components/three/PointCloudScene";
import StarfieldBackground from "@/components/three/StarfieldBackground";

export default function CanvasOverlay() {
  const keyLightRef = useRef<DirectionalLight>(null!);
  const fillLightRef = useRef<DirectionalLight>(null!);
  const [bloomSelection, setBloomSelection] = useState<Object3D[]>([]);

  const handleBloomTargetsChange = useCallback((targets: Object3D[]) => {
    setBloomSelection(targets);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <Canvas
        dpr={[1, 1.35]}
        camera={{ fov: 34, near: 0.1, far: 100, position: [0, 1.2, 2.02] }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.2} />
        <directionalLight ref={keyLightRef} position={[5.5, 6, 5]} intensity={0.92} />
        <directionalLight ref={fillLightRef} position={[-4.2, 3.4, -2.8]} intensity={0.58} />

        <Suspense fallback={null}>
          <StarfieldBackground starCount={980} radius={12} />
          <PointCloudScene />
          <HumanoidPointCloud
            pointCount={3900}
            position={[0, -1.08, -0.02]}
            onBloomTargetsChange={handleBloomTargetsChange}
          />
        </Suspense>

        <EffectComposer multisampling={0}>
          <SelectiveBloom
            selection={bloomSelection}
            lights={[keyLightRef, fillLightRef]}
            intensity={0.95}
            luminanceThreshold={0.16}
            luminanceSmoothing={0.35}
            mipmapBlur
            radius={0.45}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

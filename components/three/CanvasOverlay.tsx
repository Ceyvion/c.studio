"use client";

import { Canvas } from "@react-three/fiber";

import HumanoidPointCloud from "@/components/three/HumanoidPointCloud";
import PointCloudScene from "@/components/three/PointCloudScene";
import StarfieldBackground from "@/components/three/StarfieldBackground";

export default function CanvasOverlay() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ fov: 48, near: 0.1, far: 100, position: [0, 0.2, 3.4] }}
        gl={{ antialias: true, alpha: true }}
      >
        <StarfieldBackground starCount={1100} radius={12} />
        <PointCloudScene />
        <HumanoidPointCloud pointCount={3400} position={[1.55, -0.85, 0.02]} />
      </Canvas>
    </div>
  );
}

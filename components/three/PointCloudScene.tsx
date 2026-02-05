"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, MathUtils, PerspectiveCamera, Vector3 } from "three";

import { getScrollMotion } from "@/lib/scroll/scroll-motion-store";

const CAMERA_POSITION_CURVE = new CatmullRomCurve3(
  [
    new Vector3(0.0, 1.2, 2.02),
    new Vector3(0.14, 1.12, 2.24),
    new Vector3(0.62, 0.95, 2.8),
    new Vector3(1.3, 0.82, 3.38),
    new Vector3(1.82, 0.74, 3.9)
  ],
  false,
  "centripetal",
  0.5
);

const CAMERA_LOOKAT_CURVE = new CatmullRomCurve3(
  [
    new Vector3(0, 1.15, 0.02),
    new Vector3(0.01, 1.08, 0),
    new Vector3(0.02, 0.99, -0.03),
    new Vector3(0.03, 0.94, -0.05),
    new Vector3(0.04, 0.9, -0.07)
  ],
  false,
  "centripetal",
  0.5
);

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function sampleCameraAt(progress: number, positionTarget: Vector3, lookAtTarget: Vector3) {
  const p = clamp01(progress);
  CAMERA_POSITION_CURVE.getPoint(p, positionTarget);
  CAMERA_LOOKAT_CURVE.getPoint(p, lookAtTarget);
  return {
    fov: MathUtils.lerp(34, 46.5, smoothstep(0, 1, p))
  };
}

export default function PointCloudScene({
  reducedMotion = false
}: {
  reducedMotion?: boolean;
}) {
  const camera = useThree((state) => state.camera as PerspectiveCamera);

  const lookTargetRef = useRef(new Vector3(0, 1.15, 0.02));
  const cameraTargetRef = useRef(new Vector3(0, 1.2, 2.02));
  const sampledPositionRef = useRef(new Vector3());
  const sampledLookAtRef = useRef(new Vector3());
  const smoothedProgressRef = useRef(0);

  useEffect(() => {
    const initial = sampleCameraAt(
      0,
      sampledPositionRef.current,
      sampledLookAtRef.current
    );
    lookTargetRef.current.copy(sampledLookAtRef.current);
    cameraTargetRef.current.copy(sampledPositionRef.current);

    camera.position.copy(sampledPositionRef.current);
    camera.lookAt(sampledLookAtRef.current);
    camera.fov = initial.fov;
    camera.updateProjectionMatrix();
  }, [camera]);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    const { progress } = getScrollMotion();

    const travel = smoothstep(0, 0.55, progress);
    const settle = smoothstep(0.55, 1, progress);
    const choreoProgress = clamp01(travel * 0.9 + settle * 0.1);

    smoothedProgressRef.current = MathUtils.lerp(
      smoothedProgressRef.current,
      choreoProgress,
      1 - Math.exp(-6.6 * delta)
    );

    const target = sampleCameraAt(
      smoothedProgressRef.current,
      sampledPositionRef.current,
      sampledLookAtRef.current
    );
    const damping = 1 - Math.exp(-7.8 * delta);

    cameraTargetRef.current.lerp(sampledPositionRef.current, damping);
    lookTargetRef.current.lerp(sampledLookAtRef.current, damping * 0.9);

    camera.position.lerp(cameraTargetRef.current, damping);
    camera.lookAt(lookTargetRef.current);

    const nextFov = MathUtils.lerp(camera.fov, target.fov, damping * 0.68);
    if (Math.abs(nextFov - camera.fov) > 0.01) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}

"use client";

import dynamic from "next/dynamic";

const CanvasOverlay = dynamic(() => import("./CanvasOverlay"), { ssr: false });

export default function CanvasOverlayLazy() {
  return <CanvasOverlay />;
}


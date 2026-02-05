"use client";

import { usePathname } from "next/navigation";

import CanvasOverlayLazy from "@/components/three/CanvasOverlayLazy";

export default function CanvasOverlayGate() {
  const pathname = usePathname();

  if (pathname !== "/") {
    return null;
  }

  return <CanvasOverlayLazy />;
}

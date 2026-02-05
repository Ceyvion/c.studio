"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { MOTION_TOKENS } from "@/lib/motion/tokens";
import { ensureGsap } from "@/lib/scroll/gsap-setup";

function reduceMotionEnabled() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function RouteTransitionShell({
  children
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reduceMotionRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      reduceMotionRef.current = mediaQuery.matches;
    };

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = ensureGsap();
    const reduceMotion = reduceMotionEnabled() || reduceMotionRef.current;

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(root, { opacity: 1, y: 0 });
        gsap.set(root.querySelectorAll("[data-reveal]"), { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        root,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION_TOKENS.durations.md,
          ease: MOTION_TOKENS.easing.outExpo
        }
      );

      const revealItems = root.querySelectorAll("[data-reveal]");
      if (revealItems.length > 0) {
        gsap.fromTo(
          revealItems,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: MOTION_TOKENS.durations.lg,
            ease: MOTION_TOKENS.easing.outExpo,
            stagger: 0.04,
            delay: 0.03
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div ref={rootRef} data-route-shell="true" className="relative z-10">
      {children}
    </div>
  );
}

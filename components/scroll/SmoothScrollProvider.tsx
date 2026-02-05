"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";

import { ensureGsap } from "@/lib/scroll/gsap-setup";
import { setScrollMotion } from "@/lib/scroll/scroll-motion-store";

import { ScrollContext, type ScrollSection } from "./ScrollContext";

function getSectionsFromDom() {
  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>("[data-main-section]")
  );

  return nodes
    .map((node) => {
      const id = node.id?.trim();
      if (!id) return null;

      const label =
        node.dataset.sectionLabel?.trim() ||
        node.getAttribute("aria-label")?.trim() ||
        id.replace(/-/g, " ");

      return { id, label } satisfies ScrollSection;
    })
    .filter((item): item is ScrollSection => Boolean(item));
}

type MotionSnapshot = {
  scrollY: number;
  progress: number;
  velocity: number;
};

export default function SmoothScrollProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const sectionTriggersRef = useRef<ScrollTriggerInstance[]>([]);
  const reduceMotionRef = useRef(false);

  const uiRafRef = useRef<number | null>(null);
  const lastUiCommitRef = useRef(0);
  const latestMotionRef = useRef<MotionSnapshot>({
    scrollY: 0,
    progress: 0,
    velocity: 0
  });
  const uiSnapshotRef = useRef<MotionSnapshot>({
    scrollY: 0,
    progress: 0,
    velocity: 0
  });

  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [sections, setSections] = useState<ScrollSection[]>([]);
  const [currentSection, setCurrentSection] = useState<string | null>(null);
  const [sectionProgress, setSectionProgress] = useState<Record<string, number>>(
    {}
  );
  const [sectionRanges, setSectionRanges] = useState<
    Record<string, { start: number; end: number }>
  >({});

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = () => {
      reduceMotionRef.current = mediaQuery.matches;
    };
    updateReducedMotion();

    const lenis = new Lenis({
      lerp: reduceMotionRef.current ? 1 : 0.09,
      smoothWheel: !reduceMotionRef.current,
      syncTouch: false,
      wheelMultiplier: 0.95
    });

    lenisRef.current = lenis;

    const { gsap, ScrollTrigger } = ensureGsap();
    mediaQuery.addEventListener("change", updateReducedMotion);

    setScrollMotion({ scrollY: 0, progress: 0, velocity: 0 });

    lenis.on("scroll", (event) => {
      const snapshot = {
        scrollY: event.scroll,
        progress: event.progress,
        velocity: event.velocity
      };

      latestMotionRef.current = snapshot;
      setScrollMotion(snapshot);

      if (uiRafRef.current == null) {
        uiRafRef.current = window.requestAnimationFrame(() => {
          uiRafRef.current = null;

          const next = latestMotionRef.current;
          const now = performance.now();
          const previous = uiSnapshotRef.current;

          const shouldCommit =
            now - lastUiCommitRef.current > 34 ||
            Math.abs(next.progress - previous.progress) > 0.014 ||
            Math.abs(next.scrollY - previous.scrollY) > 18 ||
            Math.abs(next.velocity - previous.velocity) > 0.75;

          if (!shouldCommit) return;

          lastUiCommitRef.current = now;
          uiSnapshotRef.current = next;
          setScrollY(next.scrollY);
          setScrollProgress(next.progress);
          setVelocity(next.velocity);
        });
      }

      ScrollTrigger.update();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      if (uiRafRef.current != null) {
        window.cancelAnimationFrame(uiRafRef.current);
        uiRafRef.current = null;
      }
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      mediaQuery.removeEventListener("change", updateReducedMotion);
    };
  }, []);

  useEffect(() => {
    const { ScrollTrigger } = ensureGsap();

    sectionTriggersRef.current.forEach((trigger) => trigger.kill());
    sectionTriggersRef.current = [];

    const nextSections = getSectionsFromDom();
    setSections(nextSections);
    setCurrentSection(nextSections[0]?.id ?? null);

    setSectionProgress(
      Object.fromEntries(nextSections.map((section) => [section.id, 0]))
    );
    setSectionRanges(
      Object.fromEntries(
        nextSections.map((section) => [section.id, { start: 0, end: 0 }])
      )
    );

    const updateRanges = () => {
      const entries: Array<[string, { start: number; end: number }]> = [];
      for (const trigger of sectionTriggersRef.current) {
        const id = (trigger.vars as { id?: string }).id;
        if (!id) continue;
        entries.push([id, { start: trigger.start, end: trigger.end }]);
      }
      setSectionRanges(Object.fromEntries(entries));
    };

    ScrollTrigger.addEventListener("refresh", updateRanges);

    for (const section of nextSections) {
      const element = document.getElementById(section.id);
      if (!element) continue;

      const start = element.dataset.sectionStart || "top center";
      const end = element.dataset.sectionEnd || "bottom center";

      const trigger = ScrollTrigger.create({
        id: section.id,
        trigger: element,
        start,
        end,
        onEnter: () => setCurrentSection(section.id),
        onEnterBack: () => setCurrentSection(section.id),
        onUpdate: (self) => {
          setSectionProgress((prev) => {
            const prior = prev[section.id] ?? 0;
            if (Math.abs(prior - self.progress) < 0.02) return prev;
            return { ...prev, [section.id]: self.progress };
          });
        }
      });

      sectionTriggersRef.current.push(trigger);
    }

    ScrollTrigger.refresh();
    updateRanges();

    return () => {
      ScrollTrigger.removeEventListener("refresh", updateRanges);
      sectionTriggersRef.current.forEach((trigger) => trigger.kill());
      sectionTriggersRef.current = [];
    };
  }, [pathname]);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number; immediate?: boolean }
    ) => {
      const lenis = lenisRef.current;
      if (!lenis) return;
      const immediate = options?.immediate ?? reduceMotionRef.current;

      lenis.scrollTo(target, {
        offset: options?.offset ?? -96,
        immediate,
        duration: immediate ? 0 : 0.95
      });
    },
    []
  );

  const value = useMemo(
    () => ({
      scrollY,
      scrollProgress,
      velocity,
      currentSection,
      sectionProgress,
      sectionRanges,
      sections,
      scrollTo
    }),
    [
      currentSection,
      scrollProgress,
      scrollY,
      sectionProgress,
      sectionRanges,
      sections,
      velocity,
      scrollTo
    ]
  );

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}

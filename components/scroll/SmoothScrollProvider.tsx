"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";

import { ensureGsap } from "@/lib/scroll/gsap-setup";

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

export default function SmoothScrollProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const sectionTriggersRef = useRef<ScrollTriggerInstance[]>([]);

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
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis({
      lerp: reduceMotion ? 1 : 0.1,
      duration: reduceMotion ? 0 : 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: !reduceMotion,
      syncTouch: false
    });

    lenisRef.current = lenis;

    const { gsap, ScrollTrigger } = ensureGsap();

    lenis.on("scroll", (event) => {
      setScrollY(event.scroll);
      setVelocity(event.velocity);
      setScrollProgress(event.progress);
      ScrollTrigger.update();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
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
      Object.fromEntries(nextSections.map((section) => [section.id, { start: 0, end: 0 }]))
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
            if (prev[section.id] === self.progress) return prev;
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

      lenis.scrollTo(target, {
        offset: options?.offset ?? -96,
        immediate: options?.immediate ?? false,
        duration: options?.immediate ? 0 : 1.15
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

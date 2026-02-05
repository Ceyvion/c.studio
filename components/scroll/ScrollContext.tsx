"use client";

import { createContext, useContext } from "react";

export type ScrollSection = {
  id: string;
  label: string;
};

export type ScrollState = {
  scrollY: number;
  scrollProgress: number;
  velocity: number;
  currentSection: string | null;
  sectionProgress: Record<string, number>;
  sectionRanges: Record<string, { start: number; end: number }>;
  sections: ScrollSection[];
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; immediate?: boolean }
  ) => void;
};

export const ScrollContext = createContext<ScrollState | null>(null);

export function useScroll() {
  const value = useContext(ScrollContext);
  if (!value) {
    throw new Error("useScroll must be used within SmoothScrollProvider");
  }
  return value;
}

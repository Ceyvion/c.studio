"use client";

import { useMemo } from "react";

import { useScroll } from "@/components/scroll/ScrollContext";

export default function TOCBlock() {
  const { sections, currentSection, scrollTo } = useScroll();

  const toc = useMemo(
    () =>
      sections.filter(
        (section) =>
          section.id !== "intro" && section.id !== "case-studies-cta"
      ),
    [sections]
  );

  if (toc.length === 0) return null;

  return (
    <aside
      id="services-map"
      className="rounded-xl border border-border bg-background/80 p-5 shadow-[0_12px_30px_color-mix(in_oklab,var(--background)_65%,black)] backdrop-blur-md lg:sticky lg:top-28"
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Contents
          </p>
          <p className="mt-2 font-serif text-xl font-semibold tracking-tight">
            Services map
          </p>
          <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-muted">
            Choose a section and jump directly. This view tracks your position as
            you scroll.
          </p>
        </div>
        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="ui-button ui-button-ghost rounded-md px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
        >
          Top
        </button>
      </div>

      <div className="mt-5 grid gap-2">
        {toc.map((section) => {
          const active = section.id === currentSection;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollTo(`#${section.id}`)}
              className={[
                "group flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition-[background-color,border-color,transform] duration-[var(--motion-xs)] ease-[var(--ease-standard)]",
                active
                  ? "border-highlight/45 bg-highlight/10"
                  : "border-transparent hover:-translate-y-[1px] hover:border-border hover:bg-surface"
              ].join(" ")}
            >
              <span className="font-serif text-sm font-semibold tracking-tight text-foreground">
                {section.label}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted group-hover:text-accent">
                Jump
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

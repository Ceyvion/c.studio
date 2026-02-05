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
    <aside className="mb-10 rounded-xl border border-border bg-surface p-5">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Contents
          </p>
          <p className="mt-2 font-serif text-xl font-semibold tracking-tight">
            Services & sections
          </p>
        </div>
        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="rounded-md border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
        >
          Top
        </button>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {toc.map((section) => {
          const active = section.id === currentSection;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollTo(`#${section.id}`)}
              className={[
                "group flex items-center justify-between gap-3 rounded-lg border border-transparent px-3 py-2 text-left transition-colors hover:bg-background",
                active ? "bg-background" : ""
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


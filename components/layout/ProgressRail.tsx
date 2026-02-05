"use client";

import { useScroll } from "@/components/scroll/ScrollContext";

export default function ProgressRail() {
  const { sections, currentSection, sectionProgress, scrollTo } = useScroll();

  if (sections.length === 0) return null;

  return (
    <nav
      aria-label="Scroll progress"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
    >
      <div className="pointer-events-auto rounded-xl border border-border bg-[color:color-mix(in_oklab,var(--background)_86%,transparent)] px-3 py-4 shadow-sm backdrop-blur-md">
        <div className="flex flex-col gap-4">
          {sections.map((section) => {
            const active = section.id === currentSection;
            const p = sectionProgress[section.id] ?? 0;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollTo(`#${section.id}`)}
                aria-label={section.label}
                aria-current={active ? "true" : undefined}
                className="group flex items-center gap-3 text-left"
              >
                <span
                  className={[
                    "relative flex h-3 w-3 items-center justify-center rounded-full border transition-colors",
                    active
                      ? "border-foreground bg-foreground"
                      : "border-border bg-background group-hover:border-muted"
                  ].join(" ")}
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-[color:color-mix(in_oklab,var(--highlight)_50%,transparent)]"
                    style={{
                      transform: `scale(${0.65 + p * 0.35})`,
                      opacity: active ? 0.9 : 0
                    }}
                  />
                </span>
                <span
                  className={[
                    "max-w-[10rem] font-serif text-xs font-semibold leading-[1.15] transition-colors",
                    active ? "text-foreground" : "text-muted group-hover:text-accent"
                  ].join(" ")}
                >
                  {section.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}


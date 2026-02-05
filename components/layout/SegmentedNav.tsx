"use client";

import TransitionLink from "@/components/ui/TransitionLink";

type SegmentedItem = {
  href: string;
  label: string;
};

function isActive(activeHref: string, href: string) {
  if (href === "/") return activeHref === "/";
  return activeHref.startsWith(href);
}

export default function SegmentedNav({
  items,
  activeHref,
  compact = false
}: {
  items: SegmentedItem[];
  activeHref: string;
  compact?: boolean;
}) {
  return (
    <nav aria-label="Primary" className="flex">
      <div className="inline-flex overflow-hidden rounded-md border border-border bg-surface">
        {items.map((item) => {
          const active = isActive(activeHref, item.href);
          return (
            <TransitionLink
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={[
                "relative inline-flex items-center justify-center border-r border-border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-[background-color,color,transform] duration-[var(--motion-xs)] ease-[var(--ease-standard)] last:border-r-0 active:scale-[0.98]",
                compact ? "px-2" : "px-3",
                active
                  ? "bg-foreground text-background"
                  : "text-foreground hover:-translate-y-[1px] hover:bg-surface-hover"
              ].join(" ")}
            >
              <span className={compact ? "hidden sm:inline" : ""}>
                {item.label}
              </span>
              <span className={compact ? "sm:hidden" : "hidden"} aria-hidden>
                {item.label.split(" ")[0]}
              </span>
            </TransitionLink>
          );
        })}
      </div>
    </nav>
  );
}

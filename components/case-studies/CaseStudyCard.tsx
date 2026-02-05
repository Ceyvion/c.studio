"use client";

export type CaseStudy = {
  id: string;
  status: string;
  title: string;
  hook: string;
  summary: string;
  metric: {
    label: string;
    value: string;
  };
  bullets: string[];
  tags: string[];
  details: string;
};

export default function CaseStudyCard({
  study,
  expanded,
  onToggle,
  featured = false
}: {
  study: CaseStudy;
  expanded: boolean;
  onToggle: () => void;
  featured?: boolean;
}) {
  const panelId = `case-panel-${study.id}`;
  const visibleBullets = expanded ? study.bullets : study.bullets.slice(0, 1);

  return (
    <article
      data-reveal
      className={[
        "group rounded-2xl border border-border bg-[color:color-mix(in_oklab,var(--surface)_84%,transparent)] p-5 shadow-[0_18px_40px_color-mix(in_oklab,var(--background)_58%,black)] backdrop-blur-md transition-transform duration-[var(--motion-sm)] ease-[var(--ease-out-expo)] hover:-translate-y-[2px]",
        featured ? "lg:col-span-2 lg:p-8" : ""
      ].join(" ")}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        className="w-full text-left"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            {study.status}
          </p>
          <div className="text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {study.metric.label}
            </p>
            <p className="mt-1 font-serif text-lg font-semibold tracking-tight text-foreground">
              {study.metric.value}
            </p>
          </div>
        </div>

        <h2
          className={[
            "mt-5 font-serif font-semibold leading-tight tracking-tight text-foreground text-balance",
            featured ? "text-3xl sm:text-4xl" : "text-2xl"
          ].join(" ")}
        >
          {study.title}
        </h2>

        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted">
          {study.summary}
        </p>

        <p className="mt-3 hidden text-sm leading-relaxed text-accent opacity-0 transition-all duration-[var(--motion-sm)] ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100 md:block md:-translate-y-1">
          {study.hook}
        </p>

        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <span>{expanded ? "Click to collapse" : "Click to expand"}</span>
          <span aria-hidden>{expanded ? "^" : "v"}</span>
        </div>
      </button>

      <div
        id={panelId}
        className={[
          "grid overflow-hidden transition-all duration-[var(--motion-md)] ease-[var(--ease-out-expo)]",
          expanded ? "mt-5 grid-rows-[1fr] opacity-100" : "mt-4 grid-rows-[0fr] opacity-90"
        ].join(" ")}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="grid gap-2 text-sm leading-relaxed text-muted">
            {visibleBullets.map((bullet) => (
              <li key={bullet} className="flex gap-2">
                <span
                  aria-hidden
                  className="mt-[0.52em] h-1.5 w-1.5 rounded-full bg-highlight"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {expanded ? (
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {study.details}
            </p>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

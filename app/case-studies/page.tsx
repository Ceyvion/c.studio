import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Selected work — constraints, trade-offs, and what shipped."
};

const studies = [
  {
    status: "Production",
    title: "Realtime operations dashboard",
    summary:
      "A fast, resilient dashboard for teams coordinating high-frequency operations across time zones.",
    bullets: [
      "Designed data model + API contracts for event-driven updates.",
      "Built a component system with editorial hierarchy and speed.",
      "Instrumented performance, errors, and release confidence."
    ],
    tags: ["Next.js", "TypeScript", "Postgres", "GSAP"]
  },
  {
    status: "Production",
    title: "High-volume content pipeline",
    summary:
      "An internal toolchain for ingesting, validating, transforming, and shipping content at scale.",
    bullets: [
      "Batch + streaming ingestion with deterministic transforms.",
      "QA workflows and diff-based previews for editors.",
      "Deployment playbooks and observability baked in."
    ],
    tags: ["Node", "Queues", "CI/CD", "Observability"]
  },
  {
    status: "In progress",
    title: "Modernization without a rewrite",
    summary:
      "A phased migration plan that reduced risk while improving reliability and developer leverage.",
    bullets: [
      "Audited systems and produced an action-oriented roadmap.",
      "Refactored critical paths with measurable performance wins.",
      "Introduced tests and monitoring where they mattered most."
    ],
    tags: ["Architecture", "Perf", "Testing", "Infra"]
  }
];

export default function CaseStudiesPage() {
  return (
    <main id="main" className="min-h-[100dvh] px-6 pb-24 pt-28 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1200px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Selected work
        </p>
        <h1 className="mt-6 font-serif text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl">
          Case studies
        </h1>
        <p className="mt-6 max-w-[65ch] font-serif text-xl leading-relaxed text-accent">
          A small selection — focused on constraints, trade-offs, and the
          outcomes that mattered.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {studies.map((study) => (
            <article
              key={study.title}
              className="rounded-2xl border border-border bg-[color:color-mix(in_oklab,var(--background)_86%,transparent)] p-6 shadow-sm backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {study.status}
                </p>
                <div className="h-[1px] flex-1 bg-border opacity-60" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-semibold leading-tight tracking-tight">
                {study.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {study.summary}
              </p>

              <ul className="mt-5 grid gap-2 text-sm text-muted">
                {study.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span aria-hidden className="mt-[0.45em] h-1 w-1 rounded-full bg-border" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-border bg-surface p-8">
          <p className="font-serif text-2xl font-semibold tracking-tight">
            Want the details?
          </p>
          <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted">
            We can share deeper write-ups, references, and architectural notes
            in the context of a real project conversation.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-border bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:bg-accent"
            >
              Start a conversation
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md border border-border bg-background px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-surface-hover"
            >
              Back to services
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

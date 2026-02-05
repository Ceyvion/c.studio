import type { Metadata } from "next";

import CaseStudiesExperience from "@/components/case-studies/CaseStudiesExperience";
import type { CaseStudy } from "@/components/case-studies/CaseStudyCard";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Selected work — constraints, trade-offs, and what shipped."
};

const studies: CaseStudy[] = [
  {
    id: "realtime-ops",
    status: "Production",
    title: "Realtime Operations Dashboard",
    hook: "Dense operational state became a single action-oriented command surface.",
    summary:
      "A resilient dashboard for teams coordinating high-frequency operations across regions.",
    metric: {
      label: "Primary impact",
      value: "-38% triage time"
    },
    bullets: [
      "Designed event-driven contracts for fast incremental updates.",
      "Built an editorial component system tuned for scan speed.",
      "Instrumented release confidence with performance and error baselines."
    ],
    tags: ["Next.js", "TypeScript", "Postgres", "GSAP"],
    details:
      "The delivery sequence prioritized action latency first, then readability under load, then release confidence. This let the team reduce operational handoff friction while keeping UI complexity manageable."
  },
  {
    id: "content-pipeline",
    status: "Production",
    title: "High-Volume Content Pipeline",
    hook: "Editors gained trustworthy previews before high-risk publishing windows.",
    summary:
      "A toolchain for ingesting, validating, transforming, and shipping content at scale.",
    metric: {
      label: "Primary impact",
      value: "4x throughput"
    },
    bullets: [
      "Combined batch and streaming ingestion with deterministic transforms.",
      "Added diff-based previews and QA checkpoints for editorial teams.",
      "Implemented deployment playbooks with operational telemetry."
    ],
    tags: ["Node", "Queues", "CI/CD", "Observability"],
    details:
      "By making transformations deterministic and reviewable, the team could parallelize work safely while reducing rollback incidents during peak publishing periods."
  },
  {
    id: "modernization",
    status: "In progress",
    title: "Modernization Without Rewrite",
    hook: "Critical path modernization happened without pausing revenue-critical delivery.",
    summary:
      "A phased migration strategy that reduced risk while improving reliability and developer leverage.",
    metric: {
      label: "Primary impact",
      value: "0 downtime cutovers"
    },
    bullets: [
      "Audited architecture and sequenced migration around business constraints.",
      "Refactored high-risk paths first with explicit rollback checkpoints.",
      "Introduced targeted test coverage and production monitoring."
    ],
    tags: ["Architecture", "Performance", "Testing", "Infrastructure"],
    details:
      "The modernization plan paired code-path isolation with release guardrails, creating measurable reliability gains while preserving shipping cadence."
  }
];

export default function CaseStudiesPage() {
  return (
    <main id="main" className="min-h-[100dvh] px-6 pb-24 pt-28 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1200px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          Selected work
        </p>
        <h1
          data-reveal
          className="mt-6 max-w-[14ch] font-serif text-[clamp(2.75rem,6vw,4.25rem)] font-bold leading-[0.92] tracking-tight text-balance"
        >
          Case Studies
        </h1>
        <p className="mt-6 max-w-[65ch] text-[clamp(1.125rem,2vw,1.375rem)] leading-relaxed text-foreground/85 text-pretty">
          Progressive disclosure by design: the key metric first, implementation
          choices on demand.
        </p>

        <CaseStudiesExperience studies={studies} />
      </div>
    </main>
  );
}

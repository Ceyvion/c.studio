"use client";

import { useMemo, useState } from "react";

import CaseStudyCard, { type CaseStudy } from "@/components/case-studies/CaseStudyCard";
import TransitionLink from "@/components/ui/TransitionLink";

export default function CaseStudiesExperience({
  studies
}: {
  studies: CaseStudy[];
}) {
  const [expandedId, setExpandedId] = useState<string | null>(
    studies[0]?.id ?? null
  );

  const featuredStudy = studies[0] ?? null;
  const remainingStudies = useMemo(() => studies.slice(1), [studies]);

  return (
    <>
      {featuredStudy ? (
        <div className="mt-12 grid gap-6">
          <CaseStudyCard
            study={featuredStudy}
            expanded={expandedId === featuredStudy.id}
            onToggle={() =>
              setExpandedId((prev) =>
                prev === featuredStudy.id ? null : featuredStudy.id
              )
            }
            featured
          />
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {remainingStudies.map((study) => (
          <CaseStudyCard
            key={study.id}
            study={study}
            expanded={expandedId === study.id}
            onToggle={() =>
              setExpandedId((prev) => (prev === study.id ? null : study.id))
            }
          />
        ))}
      </div>

      <section
        data-reveal
        className="mt-14 rounded-2xl border border-highlight/40 bg-[color:color-mix(in_oklab,var(--highlight)_10%,var(--surface))] p-8"
      >
        <p className="font-serif text-2xl font-semibold tracking-tight">
          Need deeper implementation detail?
        </p>
        <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-foreground/80">
          We can share architecture notes, release sequences, and references in the
          context of a live project discussion.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <TransitionLink
            href="/contact"
            className="ui-button ui-button-primary inline-flex items-center justify-center rounded-md px-6 py-3 font-mono text-xs uppercase tracking-[0.16em]"
          >
            Start a conversation
          </TransitionLink>
          <TransitionLink
            href="/"
            className="ui-button ui-button-ghost inline-flex items-center justify-center rounded-md px-6 py-3 font-mono text-xs uppercase tracking-[0.16em]"
          >
            Back to services
          </TransitionLink>
        </div>
      </section>
    </>
  );
}

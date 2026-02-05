import ArticleContainer from "@/components/content/ArticleContainer";
import ServiceSection from "@/components/content/ServiceSection";
import TOCBlock from "@/components/content/TOCBlock";
import PinnedHero from "@/components/hero/PinnedHero";
import ProgressRail from "@/components/layout/ProgressRail";
import BackToTop from "@/components/scroll/BackToTop";
import TransitionLink from "@/components/ui/TransitionLink";

function SplitList({
  items
}: {
  items: Array<{ title: string; body: string }>;
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.title}
          className="rounded-xl border border-border bg-background/80 p-5"
        >
          <p className="font-serif text-lg font-semibold tracking-tight text-foreground">
            {item.title}
          </p>
          <p className="mt-2 text-base leading-relaxed text-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  return (
    <main id="main" className="relative min-h-[100dvh]">
      <PinnedHero />

      <ArticleContainer>
        <ServiceSection
          id="custom-software"
          title="Custom Software Solutions"
          lead="Discovery to deployment with clear milestones, deliberate risk control, and interfaces that stay calm under pressure."
          rail={<TOCBlock />}
        >
          <div className="space-y-8">
            <SplitList
              items={[
                {
                  title: "Discovery & planning",
                  body: "Define outcomes, constraints, and the smallest shippable scope before build momentum starts."
                },
                {
                  title: "Architecture decisions",
                  body: "Model data, APIs, and reliability boundaries so the stack stays explainable six months later."
                },
                {
                  title: "Delivery loops",
                  body: "Ship weekly with test gates, instrumentation, and transparent trade-off notes."
                },
                {
                  title: "Launch discipline",
                  body: "Release with observability, rollback strategy, and an iteration plan that keeps confidence high."
                }
              ]}
            />

            <div data-reveal className="rounded-2xl border border-border bg-surface/80 p-6 sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Typical Engagements
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Greenfield products",
                    desc: "Launch a new product fast without locking into fragile architecture."
                  },
                  {
                    title: "Modernization",
                    desc: "Refactor critical paths without pausing delivery."
                  },
                  {
                    title: "Platform upgrades",
                    desc: "Improve performance, reliability, and developer velocity across the stack."
                  },
                  {
                    title: "Design engineering",
                    desc: "Build interfaces that look editorial and behave like precise tools."
                  }
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-border bg-background/85 p-5"
                  >
                    <p className="font-serif text-lg font-semibold tracking-tight">
                      {card.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ServiceSection>

        <ServiceSection
          id="consulting"
          title="Consulting & Strategy"
          lead="An embedded second brain for sequencing hard decisions, reducing delivery risk, and improving team leverage."
        >
          <div className="space-y-7">
            <SplitList
              items={[
                {
                  title: "Technical assessment",
                  body: "Evaluate architecture, bottlenecks, and quality risk with action-first findings."
                },
                {
                  title: "Roadmap sequencing",
                  body: "Prioritize outcomes and phase work to reduce delivery turbulence."
                },
                {
                  title: "Execution pairing",
                  body: "Work directly with your team on design and implementation-critical milestones."
                },
                {
                  title: "Ongoing advisory",
                  body: "Sustain momentum through weekly guidance and measurable quality checkpoints."
                }
              ]}
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { k: "Velocity", v: "Tighter loops with fewer blockers." },
                { k: "Quality", v: "Observability, tests, and resilient defaults." },
                { k: "Experience", v: "Typography, motion, and hierarchy that hold attention." }
              ].map((item) => (
                <div
                  key={item.k}
                  className="rounded-xl border border-border bg-background/80 p-5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    {item.k}
                  </p>
                  <p className="mt-3 font-serif text-lg font-semibold tracking-tight">
                    {item.v}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ServiceSection>

        <ServiceSection
          id="case-studies"
          title="Case Studies"
          lead="A progressive preview: one sharp metric up front, then deeper implementation detail when you choose to open it."
        >
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-3">
              {[
                {
                  title: "Realtime operations dashboard",
                  metric: "-38% triage time",
                  body: "Streaming state model + action-oriented UX for distributed operations teams."
                },
                {
                  title: "High-volume content pipeline",
                  metric: "4x throughput",
                  body: "Deterministic ingestion and QA flows for high-volume publishing systems."
                },
                {
                  title: "Modernization without rewrite",
                  metric: "0 downtime",
                  body: "Phased migration with observability and test gates to preserve delivery velocity."
                }
              ].map((item) => (
                <article
                  key={item.title}
                  data-reveal
                  className="rounded-xl border border-border bg-background/85 p-5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    {item.metric}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-semibold tracking-tight text-balance">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                </article>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <TransitionLink
                href="/case-studies"
                className="ui-button ui-button-primary inline-flex items-center justify-center rounded-md px-6 py-3 font-mono text-xs uppercase tracking-[0.16em]"
              >
                Browse case studies
              </TransitionLink>
              <TransitionLink
                href="/contact"
                className="ui-button ui-button-ghost inline-flex items-center justify-center rounded-md px-6 py-3 font-mono text-xs uppercase tracking-[0.16em]"
              >
                Request references
              </TransitionLink>
            </div>
          </div>
        </ServiceSection>

        <ServiceSection
          id="contact"
          title="Contact"
          lead="Share your timeline, constraints, and success criteria. We’ll respond with a practical next step."
        >
          <div className="rounded-2xl border border-highlight/40 bg-[color:color-mix(in_oklab,var(--highlight)_12%,var(--surface))] p-6 sm:p-8">
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Email
                </p>
                <p className="mt-3 font-serif text-2xl font-semibold tracking-tight">
                  <a className="hover:text-highlight" href="mailto:hello@c.studio">
                    hello@c.studio
                  </a>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                  Include what you are building, your timeline, and one core risk
                  you want solved first.
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Next step
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                  If it is a fit, we suggest a 1-2 week discovery sprint or an
                  embedded advisory cadence with weekly delivery checkpoints.
                </p>
                <div className="mt-5">
                  <TransitionLink
                    href="/contact"
                    className="ui-button ui-button-primary inline-flex items-center justify-center rounded-md px-6 py-3 font-mono text-xs uppercase tracking-[0.16em]"
                  >
                    Open contact page
                  </TransitionLink>
                </div>
              </div>
            </div>
          </div>
        </ServiceSection>
      </ArticleContainer>

      <ProgressRail />
      <BackToTop />
    </main>
  );
}

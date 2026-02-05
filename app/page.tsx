import ArticleContainer from "@/components/content/ArticleContainer";
import ServiceSection from "@/components/content/ServiceSection";
import TOCBlock from "@/components/content/TOCBlock";
import PinnedHero from "@/components/hero/PinnedHero";
import ProgressRail from "@/components/layout/ProgressRail";
import BackToTop from "@/components/scroll/BackToTop";

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-lg border border-border bg-background p-4 text-sm leading-relaxed text-muted"
        >
          <span className="font-serif text-base font-semibold tracking-tight text-foreground">
            {item.split(" — ")[0]}
          </span>
          {item.includes(" — ") ? (
            <span className="block text-sm text-muted">{item.split(" — ")[1]}</span>
          ) : null}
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
        <TOCBlock />

        <ServiceSection
          id="custom-software"
          title="Custom software solutions"
          lead="Discovery to deployment — built in tight loops, shipped with confidence, and maintained like it matters."
        >
          <BulletList
            items={[
              "Discovery & planning — clarify outcomes, constraints, and the smallest shippable slice.",
              "Architecture design — data, APIs, infra, and performance decisions that won’t haunt you.",
              "Development & testing — pragmatic engineering with ruthless QA and observable systems.",
              "Deployment & support — release strategy, monitoring, and iteration without drama."
            ]}
          />

          <div className="mt-8 rounded-xl border border-border bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Typical engagements
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Greenfield build",
                  desc: "A product that ships fast, feels premium, and scales."
                },
                {
                  title: "Modernization",
                  desc: "Untangle legacy systems without rewriting your business."
                },
                {
                  title: "Platform work",
                  desc: "Performance, architecture, infra, and reliability upgrades."
                },
                {
                  title: "Design engineering",
                  desc: "Interfaces that read like an editorial and behave like a tool."
                }
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-lg border border-border bg-background p-4"
                >
                  <p className="font-serif text-base font-semibold tracking-tight">
                    {card.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ServiceSection>

        <ServiceSection
          id="consulting"
          title="Consulting & strategy"
          lead="A second brain for hard decisions: technical direction, risk mitigation, delivery systems, and calm execution."
        >
          <BulletList
            items={[
              "Technical assessment — audit architecture, quality, and bottlenecks with a clear scorecard.",
              "Strategic roadmap — prioritize impact, sequence delivery, and align stakeholders.",
              "Implementation guidance — pair with your team, unblock, and raise engineering leverage.",
              "Ongoing advisory — monthly or weekly support for critical initiatives."
            ]}
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { k: "Velocity", v: "Tighter loops, fewer meetings." },
              { k: "Quality", v: "Testing, observability, systems thinking." },
              { k: "Taste", v: "Typography, motion, and crisp interfaces." }
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-xl border border-border bg-background p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {item.k}
                </p>
                <p className="mt-3 font-serif text-lg font-semibold tracking-tight">
                  {item.v}
                </p>
              </div>
            ))}
          </div>
        </ServiceSection>

        <ServiceSection
          id="case-studies"
          title="Case studies"
          lead="A small selection — the interesting parts: constraints, trade-offs, and what shipped."
        >
          <div className="rounded-xl border border-border bg-background p-6">
            <p className="text-sm leading-relaxed text-muted">
              We’ll keep this tight and honest. Each story focuses on the
              technical decisions and the outcomes — not the fluff.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="/case-studies"
                className="inline-flex items-center justify-center rounded-md border border-border bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:bg-accent"
              >
                Browse case studies
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-surface-hover"
              >
                Request references
              </a>
            </div>
          </div>
        </ServiceSection>

        <ServiceSection
          id="contact"
          title="Contact"
          lead="If you’re evaluating a build, a modernization, or a roadmap — send a short note. We’ll respond quickly."
        >
          <div className="rounded-xl border border-border bg-background p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Email
                </p>
                <p className="mt-2 font-serif text-xl font-semibold tracking-tight">
                  <a className="hover:text-accent" href="mailto:hello@c.studio">
                    hello@c.studio
                  </a>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Include a one-liner about what you’re building, timeline, and
                  constraints.
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Next step
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  If it’s a fit, we’ll propose a discovery sprint (1–2 weeks) or
                  an embedded advisory cadence.
                </p>
                <div className="mt-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md border border-border bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:bg-accent"
                  >
                    Open the contact page
                  </a>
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

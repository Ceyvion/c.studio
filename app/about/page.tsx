import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "A small studio built for complex software and calm delivery."
};

const values = [
  {
    title: "Craft",
    body: "We sweat structure, typography, performance, and correctness — because the details compound."
  },
  {
    title: "Clarity",
    body: "We bias toward simple systems, clean interfaces, and decisions that can be explained in plain language."
  },
  {
    title: "Calm urgency",
    body: "Fast, focused execution without chaos. We ship in tight loops and protect momentum."
  },
  {
    title: "Ownership",
    body: "We deliver like it’s our product: measurable outcomes, honest trade-offs, and systems that last."
  }
];

export default function AboutPage() {
  return (
    <main id="main" className="min-h-[100dvh] px-6 pb-24 pt-28 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1200px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          About
        </p>
        <h1 className="mt-6 font-serif text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl">
          A studio for systems that ship.
        </h1>
        <p className="mt-6 max-w-[68ch] font-serif text-xl leading-relaxed text-accent">
          c.studio partners with teams building products where the engineering
          decisions are inseparable from the experience. We bring taste, rigor,
          and a calm delivery system.
        </p>

        <section className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl font-semibold tracking-tight">
              The story
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              We’re a small practice built around shipping: discovery that turns
              into execution, architecture that stays explainable, and interfaces
              that read like an editorial.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Our work spans greenfield builds, modernization, and embedded
              advisory — with an obsession for performance, clarity, and
              reliability.
            </p>
          </div>

          <div className="grid gap-6 lg:col-span-7 sm:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-border bg-[color:color-mix(in_oklab,var(--background)_86%,transparent)] p-6 shadow-sm backdrop-blur-md"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Value
                </p>
                <p className="mt-3 font-serif text-xl font-semibold tracking-tight">
                  {value.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-border bg-surface p-8">
          <p className="font-serif text-2xl font-semibold tracking-tight">
            How we work
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Discovery sprint",
                body: "1–2 weeks to align outcomes, clarify risk, and map a build plan."
              },
              {
                title: "Build phase",
                body: "Iterative delivery with testing, instrumentation, and weekly demos."
              },
              {
                title: "Launch & iterate",
                body: "Release strategy, monitoring, and a steady cadence of improvements."
              }
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-background p-5"
              >
                <p className="font-serif text-lg font-semibold tracking-tight">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-border bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:bg-accent"
            >
              Contact
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center rounded-md border border-border bg-background px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-surface-hover"
            >
              Case studies
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}


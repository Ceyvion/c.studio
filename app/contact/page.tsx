import type { Metadata } from "next";

import ContactForm from "./ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Project inquiries and consulting — reach out to c.studio."
};

export default function ContactPage() {
  return (
    <main id="main" className="min-h-[100dvh] px-6 pb-24 pt-28 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1200px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Contact
        </p>
        <h1 className="mt-6 font-serif text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl">
          Start a conversation.
        </h1>
        <p className="mt-6 max-w-[68ch] font-serif text-xl leading-relaxed text-accent">
          Tell us what you’re building, what’s blocked, and what “success” looks
          like. We’ll reply quickly.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-[color:color-mix(in_oklab,var(--background)_86%,transparent)] p-6 shadow-sm backdrop-blur-md sm:p-8">
              <ContactForm />
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <p className="font-serif text-2xl font-semibold tracking-tight">
                Details
              </p>

              <div className="mt-6 grid gap-5 text-sm text-muted">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    Email
                  </p>
                  <p className="mt-2 font-serif text-xl font-semibold tracking-tight text-foreground">
                    <a className="hover:text-accent" href="mailto:hello@c.studio">
                      hello@c.studio
                    </a>
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    Location
                  </p>
                  <p className="mt-2">New York · Remote</p>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    What to include
                  </p>
                  <ul className="mt-2 grid gap-2">
                    {[
                      "Timeline and constraints",
                      "Team size and stack (if known)",
                      "Links to anything public",
                      "A quick description of the problem"
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden className="mt-[0.45em] h-1 w-1 rounded-full bg-border" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}


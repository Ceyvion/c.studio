import TransitionLink from "@/components/ui/TransitionLink";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-[color:color-mix(in_oklab,var(--background)_92%,transparent)] px-6 py-12 sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-serif text-2xl font-semibold tracking-tight">
            Let’s build something enduring.
          </p>
          <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted">
            Strategy, engineering, and design — delivered with calm urgency.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <TransitionLink
              href="/contact"
              className="ui-button ui-button-primary inline-flex items-center justify-center rounded-md px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em]"
            >
              Contact
            </TransitionLink>
            <TransitionLink
              href="/case-studies"
              className="ui-button ui-button-ghost inline-flex items-center justify-center rounded-md px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em]"
            >
              Case studies
            </TransitionLink>
          </div>
        </div>

        <div className="flex flex-col gap-3 text-sm text-muted">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            c.studio
          </p>
          <p>New York · Remote</p>
          <p>
            <a className="hover:text-foreground" href="mailto:hello@c.studio">
              hello@c.studio
            </a>
          </p>
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} c.studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

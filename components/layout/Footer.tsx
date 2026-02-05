import Link from "next/link";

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
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-border bg-foreground px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-background transition-colors hover:bg-accent"
            >
              Contact
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-surface-hover"
            >
              Case studies
            </Link>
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

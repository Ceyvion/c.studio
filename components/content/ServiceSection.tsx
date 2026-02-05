export default function ServiceSection({
  id,
  title,
  lead,
  rail,
  children
}: {
  id: string;
  title: string;
  lead?: string;
  rail?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-main-section
      data-section-label={title}
      data-reveal
      className="scroll-mt-24 rounded-2xl border border-border bg-[color:color-mix(in_oklab,var(--surface)_84%,transparent)] px-5 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-10"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <header className="lg:col-span-4">
          <h2
            className="scroll-mt-24 font-serif text-[clamp(2rem,3.8vw,2.75rem)] font-semibold leading-[1.05] tracking-tight text-balance"
          >
            {title}
          </h2>
          {lead ? (
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-foreground/80">
              {lead}
            </p>
          ) : null}
          {rail ? <div className="mt-6 hidden lg:block">{rail}</div> : null}
        </header>

        <div className="lg:col-span-8">
          {rail ? <div className="mb-6 lg:hidden">{rail}</div> : null}
          {children}
        </div>
      </div>
    </section>
  );
}

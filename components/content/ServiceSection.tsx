export default function ServiceSection({
  id,
  title,
  lead,
  children
}: {
  id: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-main-section
      data-section-label={title}
      className="scroll-mt-24 border-t border-border py-12 first:border-t-0 first:pt-0"
    >
      <header className="max-w-[62ch]">
        <h2
          data-main-section
          className="scroll-mt-24 font-serif text-3xl font-semibold leading-tight tracking-tight"
        >
          {title}
        </h2>
        {lead ? (
          <p className="mt-4 text-sm leading-relaxed text-muted">{lead}</p>
        ) : null}
      </header>
      <div className="mt-7">{children}</div>
    </section>
  );
}

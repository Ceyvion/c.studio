export default function ArticleContainer({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="relative z-10 -mt-[80vh] px-6 pb-24 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1200px]">
        <div className="w-full md:w-[60%] md:min-w-[560px]">
          <div className="rounded-2xl border border-border bg-[color:color-mix(in_oklab,var(--background)_86%,transparent)] p-6 shadow-sm backdrop-blur-md sm:p-8">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}


export default function ArticleContainer({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="relative z-10 px-6 pb-24 pt-20 sm:px-10 sm:pt-16 lg:px-14 lg:pt-24">
      <div className="mx-auto max-w-[1200px] space-y-8 sm:space-y-10 lg:space-y-12">
        {children}
      </div>
    </section>
  );
}

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden bg-ink-deep">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-neon/10 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-skyline/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <span className="text-xs uppercase tracking-[0.3em] text-neon">
          {eyebrow}
        </span>
        <h1 className="font-display text-6xl md:text-8xl tracking-wider mt-3 heading-underline">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-lg text-bone-dim leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 skyline-stripe" />
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/site";

export default function ServicesGrid() {
  return (
    <section className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-neon">
              What We Do
            </span>
            <h2 className="font-display text-5xl md:text-6xl tracking-wider mt-3 heading-underline">
              Services
            </h2>
          </div>
          <p className="max-w-md text-bone-dim">
            From a daily-driver maintenance wash to a full ceramic + PPF build,
            we handle every layer of finish work in-house.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              className="card-tilt group relative overflow-hidden border border-ink-line bg-ink-soft"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink/40 to-transparent" />

                {s.badge && (
                  <span className="absolute top-4 right-4 px-3 py-1 text-[10px] uppercase tracking-widest bg-neon text-ink font-bold">
                    {s.badge}
                  </span>
                )}

                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shine-sweep" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl tracking-wider">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-bone-dim line-clamp-2">
                    {s.blurb}
                  </p>
                  <span className="inline-flex items-center gap-2 mt-4 text-xs uppercase tracking-widest text-neon">
                    Learn more
                    <span className="transition group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

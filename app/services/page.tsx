import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { services } from "@/lib/site";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Services"
        subtitle="Detail, correction, coatings, film, and wraps — every layer of finish work, all under one roof."
      />

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl space-y-24">
          {services.map((s, i) => (
            <div
              key={s.slug}
              id={s.slug}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden border border-ink-line shadow-card group">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                {s.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-widest bg-neon text-ink font-bold">
                    {s.badge}
                  </span>
                )}
              </div>
              <div>
                <span className="text-xs uppercase tracking-[0.3em] text-neon">
                  0{i + 1} · Service
                </span>
                <h2 className="font-display text-4xl md:text-5xl tracking-wider mt-3">
                  {s.title}
                </h2>
                <p className="mt-6 text-bone-dim leading-relaxed text-lg">
                  {s.blurb}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex mt-8 px-6 py-3 border border-bone/30 uppercase tracking-wider text-sm hover:border-neon hover:text-neon transition"
                >
                  Get a Quote →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}

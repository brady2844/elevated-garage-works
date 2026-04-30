import Image from "next/image";
import Link from "next/link";

export default function PPFShowcase() {
  return (
    <section className="relative py-28 px-6 overflow-hidden bg-ink-deep">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-neon/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-skyline/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-neon">
            Featured · Self-Healing Tech
          </span>
          <h2 className="font-display text-5xl md:text-6xl tracking-wider mt-3 heading-underline">
            Paint Protection Film
          </h2>
          <p className="mt-6 text-lg text-bone-dim leading-relaxed">
            PPF is invisible armor. A self-healing thermoplastic urethane layer
            that absorbs rock chips, swirls, and minor scratches — then heals
            itself with heat. The shine you see today, locked in for years.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              "Self-healing top coat",
              "10-year manufacturer warranty",
              "Hydrophobic finish, easy wash",
              "Clear, gloss, satin, or color options",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1.5 inline-block h-2 w-2 bg-neon" />
                <span className="text-bone">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex gap-4">
            <Link
              href="/contact"
              className="px-7 py-4 bg-neon text-ink font-bold uppercase tracking-wider text-sm hover:bg-neon-soft transition"
            >
              Get a PPF Quote
            </Link>
            <Link
              href="/services#ppf"
              className="px-7 py-4 border border-bone/30 uppercase tracking-wider text-sm hover:border-neon hover:text-neon transition"
            >
              How It Works
            </Link>
          </div>
        </div>

        {/* PPF reveal animation: clear film "applies" over the diagram */}
        <div className="relative group">
          <div className="relative aspect-[4/3] overflow-hidden border border-ink-line bg-ink shadow-card">
            <Image
              src="/ppf.jpg"
              alt="Paint Protection Film diagram"
              fill
              className="object-cover"
            />
            {/* Reveal overlay – sweeps a tinted "film" across the image */}
            <div className="absolute inset-0 bg-gradient-to-r from-neon/0 via-neon/15 to-skyline/20 animate-ppf-reveal" />
            {/* Shine sweep on hover */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shine-sweep" />
            </div>

            {/* Corner labels */}
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-ink/80 backdrop-blur text-xs uppercase tracking-widest border border-neon/40">
              <span className="h-1.5 w-1.5 bg-neon animate-pulse-ring rounded-full" />
              Applying Film
            </div>
            <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-ink/80 backdrop-blur text-xs uppercase tracking-widest border border-skyline/40">
              Self-Healing Layer
            </div>
          </div>

          <div className="absolute -bottom-6 -right-6 hidden md:block">
            <div className="px-6 py-4 bg-neon text-ink font-display text-2xl tracking-wider shadow-neon">
              10 YR<span className="text-base ml-1">warranty</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

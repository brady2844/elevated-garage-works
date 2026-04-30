import Link from "next/link";
import { benefits } from "@/lib/site";

export default function BenefitsGrid() {
  return (
    <section className="relative py-28 px-6 bg-ink">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <span className="text-xs uppercase tracking-[0.3em] text-neon">
            Why It Matters
          </span>
          <h2 className="font-display text-5xl tracking-wider mt-3 heading-underline">
            Benefits of Working With Us
          </h2>
          <p className="mt-6 text-bone-dim leading-relaxed">
            Coastal Alabama isn't kind to paint, gel coat, or glass. Every
            service we offer is built around protecting your investment for the
            long haul.
          </p>
          <Link
            href="/contact"
            className="inline-flex mt-8 px-6 py-3 bg-neon text-ink font-bold uppercase tracking-wider text-sm hover:bg-neon-soft transition"
          >
            Book an Appointment
          </Link>
        </div>

        <div className="lg:col-span-3 grid sm:grid-cols-2 xl:grid-cols-3 gap-px bg-ink-line">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="bg-ink-soft p-8 hover:bg-ink transition group"
            >
              <div className="text-neon mb-4 group-hover:scale-110 transition origin-left">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 15 8.5 22 9.3 17 14 18.2 21 12 17.8 5.8 21 7 14 2 9.3 9 8.5" />
                </svg>
              </div>
              <h3 className="font-display text-xl tracking-wider">{b.title}</h3>
              <p className="mt-3 text-sm text-bone-dim leading-relaxed">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

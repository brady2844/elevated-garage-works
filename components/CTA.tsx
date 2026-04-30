import Link from "next/link";
import { site } from "@/lib/site";

export default function CTA() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl relative overflow-hidden bg-gradient-to-br from-ink-soft via-ink to-ink-deep border border-ink-line p-12 md:p-20">
        <div className="absolute -top-32 -right-32 h-72 w-72 rounded-full bg-neon/10 blur-3xl" />
        <div className="relative grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-display text-4xl md:text-6xl tracking-wider leading-[0.95]">
              Ready to <span className="text-neon">elevate</span> your finish?
            </h2>
            <p className="mt-6 text-bone-dim text-lg leading-relaxed">
              Tell us what you're driving and what you want done — we'll get you
              on the calendar.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <Link
              href="/contact"
              className="px-8 py-5 bg-neon text-ink font-bold uppercase tracking-wider text-center shadow-neon hover:bg-neon-soft transition"
            >
              Book an Appointment
            </Link>
            <a
              href={site.phoneHref}
              className="px-8 py-5 border border-bone/30 uppercase tracking-wider text-center hover:border-neon hover:text-neon transition"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

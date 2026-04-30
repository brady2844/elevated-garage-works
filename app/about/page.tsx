import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { site } from "@/lib/site";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who We Are"
        title="About Elevated Garage Works"
        subtitle="A coatings, wraps, and detail shop built around one idea: do it once, do it right, and don't cut corners on the prep nobody sees."
      />

      <section className="relative py-24 px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/5] overflow-hidden border border-ink-line shadow-card">
            <Image src="/worker.jpg" alt="Our team" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
          </div>
          <div>
            <h2 className="font-display text-4xl md:text-5xl tracking-wider heading-underline">
              The Standard
            </h2>
            <p className="mt-6 text-bone-dim leading-relaxed">
              Elevated Garage Works was founded on the Gulf Coast for the Gulf
              Coast. Salt, sun, humidity, and storm season chew up paint, gel
              coat, and glass — so we built a shop equipped to fight back.
            </p>
            <p className="mt-4 text-bone-dim leading-relaxed">
              Every coating, every wrap, and every detail starts with prep that
              actually matters: full decontamination, paint correction when it's
              needed, and a controlled environment for installs. No shortcuts.
              No "good enough."
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { stat: "100%", label: "In-House Work" },
                { stat: "Revivify", label: "Certified Installer" },
                { stat: "Baldwin", label: "County Born" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl text-neon">{s.stat}</div>
                  <div className="text-xs uppercase tracking-widest text-bone-dim mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

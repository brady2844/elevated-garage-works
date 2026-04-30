import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";

const items = [
  { src: "/corvette.jpg", label: "Corvette · Detail + Coating" },
  { src: "/boat-after.jpg", label: "Center Console · Gel Coat Restore" },
  { src: "/ppf.jpg", label: "PPF · Self-Healing Layer" },
  { src: "/worker.jpg", label: "In the Bay" },
  { src: "/boat-before.jpg", label: "Before · Heavy Oxidation" },
  { src: "/corvette.jpg", label: "Ceramic · Revivify" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Recent Work"
        title="Gallery"
        subtitle="A rotating cut of recent builds, restorations, and finish work. Add your truck, boat, or build to the list."
      />

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <figure
              key={i}
              className="card-tilt group relative aspect-square overflow-hidden border border-ink-line bg-ink-soft"
            >
              <Image
                src={item.src}
                alt={item.label}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink/30 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 font-display tracking-wider text-lg">
                {item.label}
              </figcaption>
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shine-sweep" />
              </div>
            </figure>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}

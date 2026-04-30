import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";

const posts = [
  {
    title: "Why Gel Coat Fades — and How to Stop It",
    excerpt:
      "Faded gel coat isn't age, it's UV and salt damage. Here's what's happening at the surface, and what we do to bring it back.",
    image: "/boat-before.jpg",
    date: "Coming Soon",
  },
  {
    title: "Ceramic vs. PPF: When to Use Each",
    excerpt:
      "They're not the same product, and they're not the same fix. A breakdown of what each layer actually does.",
    image: "/ppf.jpg",
    date: "Coming Soon",
  },
  {
    title: "What Goes Into a Real Paint Correction",
    excerpt:
      "A peek at what actually happens during a multi-stage paint correction — and why prep is the part that matters.",
    image: "/worker.jpg",
    date: "Coming Soon",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="From the Bay"
        title="Blog"
        subtitle="Notes on coatings, wraps, and finish work — written from the shop floor."
      />

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <article
              key={i}
              className="card-tilt group relative overflow-hidden border border-ink-line bg-ink-soft"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes="(max-width:1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <span className="text-xs uppercase tracking-[0.3em] text-neon">
                  {p.date}
                </span>
                <h3 className="font-display text-2xl tracking-wider mt-2">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-bone-dim leading-relaxed">
                  {p.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}

import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";

const reviews = [
  {
    quote:
      "Brought in my Corvette for a full ceramic and they treated it like their own. Finish is glass — water beads off like nothing.",
    name: "Customer Name",
    detail: "Ceramic Coating · Corvette",
  },
  {
    quote:
      "Gel coat on my center console looked dead. They restored it and the Revivify coating has held up through a full season.",
    name: "Customer Name",
    detail: "Boat Detail · Gel Coat",
  },
  {
    quote:
      "Wrapped the front end with PPF and got the windows tinted. Clean install, dialed lines, and a fair price.",
    name: "Customer Name",
    detail: "PPF + Tint",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="What People Say"
        title="Reviews"
        subtitle="Word of mouth runs the Gulf Coast. Here's what folks are saying — full Google reviews coming online soon."
      />

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <article
              key={i}
              className="card-tilt relative border border-ink-line bg-ink-soft p-8"
            >
              <div className="text-neon font-display text-5xl leading-none">
                "
              </div>
              <p className="mt-4 text-bone leading-relaxed">{r.quote}</p>
              <div className="mt-8 pt-6 border-t border-ink-line">
                <div className="font-display text-lg tracking-wider">
                  {r.name}
                </div>
                <div className="text-xs uppercase tracking-widest text-bone-dim mt-1">
                  {r.detail}
                </div>
              </div>
              <div className="mt-4 flex gap-1 text-neon">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j}>★</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}

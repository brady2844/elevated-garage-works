import PageHeader from "@/components/PageHeader";
import { site, services } from "@/lib/site";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Book an Appointment"
        subtitle="Tell us about the vehicle and what you want done. We'll get back to you with availability and a quote."
      />

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-3 gap-12">
          <form className="lg:col-span-2 grid gap-5 bg-ink-soft border border-ink-line p-8 md:p-10">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" name="name" required />
              <Field label="Phone" name="phone" type="tel" />
            </div>
            <Field label="Email" name="email" type="email" required />

            <div>
              <label className="block text-xs uppercase tracking-widest text-bone-dim mb-2">
                Service Needed
              </label>
              <select
                name="service"
                className="w-full bg-ink border border-ink-line px-4 py-3 text-bone focus:border-neon focus:outline-none transition"
              >
                <option>Select a service…</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
                <option>Multiple / Not Sure</option>
              </select>
            </div>

            <Field label="Vehicle (Year / Make / Model)" name="vehicle" />

            <div>
              <label className="block text-xs uppercase tracking-widest text-bone-dim mb-2">
                Details
              </label>
              <textarea
                name="details"
                rows={5}
                placeholder="Anything we should know — condition, timing, goals…"
                className="w-full bg-ink border border-ink-line px-4 py-3 text-bone focus:border-neon focus:outline-none transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 px-7 py-4 bg-neon text-ink font-bold uppercase tracking-wider text-sm hover:bg-neon-soft transition shadow-neon"
            >
              Send Request
            </button>

            <p className="text-xs text-bone-dim">
              Online booking via Calendly coming soon.
            </p>
          </form>

          <aside className="space-y-8">
            <Block title="Visit">
              <p>{site.address.street}</p>
              <p>{site.address.cityState}</p>
            </Block>
            <Block title="Phone">
              <a
                href={site.phoneHref}
                className="text-neon hover:text-neon-soft text-xl font-display tracking-wider"
              >
                {site.phone}
              </a>
            </Block>
            <Block title="Hours">
              <ul className="space-y-1">
                {site.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="text-bone-dim">{h.time}</span>
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="Service Area">
              <p>{site.serviceAreas.join(" · ")}</p>
            </Block>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-bone-dim mb-2">
        {label} {required && <span className="text-neon">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full bg-ink border border-ink-line px-4 py-3 text-bone focus:border-neon focus:outline-none transition"
      />
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-ink-line bg-ink-soft p-6">
      <h3 className="font-display text-lg tracking-wider mb-3">{title}</h3>
      <div className="text-sm text-bone leading-relaxed">{children}</div>
    </div>
  );
}

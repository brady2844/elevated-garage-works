import Link from "next/link";
import Image from "next/image";
import { site, navLinks } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-ink-line bg-ink-deep mt-32">
      <div className="h-1 skyline-stripe" />
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 rounded-full overflow-hidden ring-1 ring-neon/40">
              <Image src="/logo.jpg" alt={site.name} fill className="object-cover" sizes="48px" />
            </div>
            <div className="font-display text-xl tracking-wider">
              ELEVATED <span className="text-neon">GARAGE</span> WORKS
            </div>
          </div>
          <p className="mt-4 text-sm text-bone-dim leading-relaxed">
            {site.tagline}
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg tracking-wider mb-4">Visit</h4>
          <p className="text-sm text-bone-dim">{site.address.street}</p>
          <p className="text-sm text-bone-dim">{site.address.cityState}</p>
          <a
            href={site.phoneHref}
            className="block mt-3 text-sm text-neon hover:text-neon-soft"
          >
            {site.phone}
          </a>
        </div>

        <div>
          <h4 className="font-display text-lg tracking-wider mb-4">Hours</h4>
          <ul className="space-y-1 text-sm text-bone-dim">
            {site.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg tracking-wider mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-bone-dim hover:text-neon">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="text-bone-dim hover:text-neon">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-bone-dim">
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>
            Serving {site.serviceAreas.slice(0, -1).join(", ")} & {site.serviceAreas.slice(-1)}
          </span>
        </div>
      </div>
    </footer>
  );
}

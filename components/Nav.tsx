import Link from "next/link";
import Image from "next/image";
import { navLinks, site } from "@/lib/site";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-ink/70 border-b border-ink-line">
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-12 w-12 rounded-full overflow-hidden ring-1 ring-neon/40 group-hover:ring-neon transition">
            <Image
              src="/logo.jpg"
              alt={site.name}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
          <div className="leading-tight">
            <div className="font-display text-xl tracking-wider">
              ELEVATED <span className="text-neon">GARAGE</span> WORKS
            </div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-bone-dim">
              Coatings · Wraps · More
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-widest text-bone-dim hover:text-neon transition"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-3 bg-neon text-ink font-bold uppercase tracking-wider text-sm hover:bg-neon-soft transition shadow-neon"
        >
          Book an Appointment
        </Link>
      </div>
    </header>
  );
}

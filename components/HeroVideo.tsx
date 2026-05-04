"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const restart = () => {
      v.currentTime = 0;
      v.play().catch(() => {});
    };
    v.addEventListener("ended", restart);
    return () => v.removeEventListener("ended", restart);
  }, []);

  return (
    <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        poster="/corvette.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/hero.mov" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 h-full flex flex-col justify-center">
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-neon mb-6">
          <span className="h-2 w-2 rounded-full bg-neon animate-pulse-ring" />
          Now Booking · Baldwin County
        </span>
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl tracking-wider leading-[0.9] max-w-4xl">
          ELEVATED
          <br />
          <span className="text-neon">STANDARDS.</span>
          <br />
          UNMATCHED FINISH.
        </h1>
        <p className="mt-8 max-w-xl text-lg text-bone-dim leading-relaxed">
          Coatings, wraps, and detail work for the people who notice the
          difference. Built for Gulf Coast cars, trucks, and boats.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="px-7 py-4 bg-neon text-ink font-bold uppercase tracking-wider text-sm hover:bg-neon-soft transition shadow-neon"
          >
            Book an Appointment
          </Link>
          <Link
            href="/services"
            className="px-7 py-4 border border-bone/30 text-bone uppercase tracking-wider text-sm hover:border-neon hover:text-neon transition"
          >
            See Our Services
          </Link>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 skyline-stripe z-10" />
    </section>
  );
}

"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const wrap = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!wrap.current) return;
    const rect = wrap.current.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, next)));
  };

  return (
    <section className="relative py-28 px-6 bg-ink-deep">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-neon">
            Real Work
          </span>
          <h2 className="font-display text-5xl md:text-6xl tracking-wider mt-3 heading-underline">
            Gel Coat Restoration
          </h2>
          <p className="mt-6 text-lg text-bone-dim leading-relaxed">
            Faded gel coat isn't age — it's UV and salt damage from every day
            on the water without protection. We restore the shine, then lock it
            in with a Revivify marine coating that fights back.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6">
            {[
              { stat: "100%", label: "Gloss Restored" },
              { stat: "5+ yr", label: "Coating Life" },
              { stat: "0", label: "Compromises" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl text-neon">{s.stat}</div>
                <div className="text-xs uppercase tracking-widest text-bone-dim mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          ref={wrap}
          className="relative aspect-[4/3] overflow-hidden border border-ink-line bg-ink select-none cursor-ew-resize shadow-card"
          onMouseMove={(e) => handleMove(e.clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        >
          <Image
            src="/boat-after.jpg"
            alt="After"
            fill
            className="object-cover"
            sizes="(max-width:1024px) 100vw, 50vw"
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${pos}%` }}
          >
            <Image
              src="/boat-before.jpg"
              alt="Before"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </div>

          <div
            className="absolute top-0 bottom-0 w-0.5 bg-neon shadow-[0_0_20px_rgba(158,255,0,0.7)]"
            style={{ left: `${pos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-0 h-12 w-12 rounded-full bg-neon flex items-center justify-center text-ink font-bold animate-pulse-ring">
              ⇄
            </div>
          </div>

          <div className="absolute top-4 left-4 px-3 py-1.5 bg-ink/80 backdrop-blur text-xs uppercase tracking-widest border border-bone/20">
            Before
          </div>
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-neon text-ink text-xs uppercase tracking-widest font-bold">
            After
          </div>
        </div>
      </div>
    </section>
  );
}

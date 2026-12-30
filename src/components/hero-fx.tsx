"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative motion behind the hero copy (owner, 2026-12-30). CSS only, styles in globals.css (`.hero-fx-*`).
 * The glows show at every width. From xl, rings, pulses and data streams sit on the AI core of the
 * 1920×832 artwork, 486 px right of and 20 px below its centre; --u is one artwork pixel (see `.hero`).
 * While the hero is off screen, `data-offscreen` on the section pauses all its CSS animations.
 */
const rings = [
  { size: 430, dash: "9 5 22 64", color: "text-cyan", speed: "hero-fx-spin", dot: 3.2 },
  { size: 610, dash: "16 40 6 38", color: "text-violet", speed: "hero-fx-spin-back", dot: 2.6 },
];

/** Curves from the edge of the artwork into the core tile, in artwork pixels around the core. */
const streams = [
  { d: "M-420 250C-300 250-250 60-88 40", color: "text-lavender" },
  { d: "M-330-300C-220-280-170-110-60-88", color: "text-cyan" },
  { d: "M410-60C300-60 220-20 88-10", color: "text-mint" },
  { d: "M330 310C250 300 160 180 62 88", color: "text-violet" },
  { d: "M-60 370C-60 270-20 200-14 88", color: "text-cyan" },
];

export function HeroFx() {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const section = layer.current?.closest("section");
    if (!section) return;
    const io = new IntersectionObserver(([entry]) => section.toggleAttribute("data-offscreen", !entry.isIntersecting));
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={layer} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <span className="hero-fx-glow top-[-20%] left-[-10%] bg-[radial-gradient(closest-side,rgba(46,75,255,0.34),transparent)]" />
      <span className="hero-fx-glow right-[-8%] bottom-[-35%] bg-[radial-gradient(closest-side,rgba(124,92,255,0.3),transparent)]" style={{ animationDelay: "-9s", animationDirection: "alternate-reverse" }} />
      <div className="absolute top-[calc(50%+20*var(--u))] left-[calc(50%+486*var(--u))] hidden xl:block">
        {[0, 1, 2].map((i) => (
          <span key={i} className="hero-fx-pulse" style={{ animationDelay: `${i * 1.6}s` }} />
        ))}
        {rings.map((r) => (
          <svg
            key={r.size}
            viewBox="-50 -50 100 100"
            fill="none"
            stroke="currentColor"
            className={`absolute -translate-1/2 overflow-visible ${r.color} ${r.speed}`}
            style={{ width: `calc(${r.size} * var(--u))`, height: `calc(${r.size} * var(--u))`, maxWidth: "none" }}
          >
            <circle r="50" pathLength="100" strokeDasharray={r.dash} strokeWidth="0.45" strokeLinecap="round" opacity="0.75" />
            <circle cx="50" r={r.dot / 2} fill="currentColor" stroke="none" />
            <circle cx="50" r={r.dot} fill="currentColor" stroke="none" opacity="0.25" />
          </svg>
        ))}
        <svg viewBox="-500 -500 1000 1000" fill="none" stroke="currentColor" strokeLinecap="round" className="absolute size-[calc(1000*var(--u))] max-w-none -translate-1/2">
          {streams.map((s, i) => (
            <g key={s.d} className={s.color}>
              <path d={s.d} strokeWidth="1" opacity="0.18" />
              <path d={s.d} pathLength="100" strokeWidth="3" className="hero-fx-stream" style={{ animationDelay: `${i * 0.7}s` }} />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

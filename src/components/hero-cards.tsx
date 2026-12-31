import Link from "next/link";
import type { ReactNode } from "react";
import { hero } from "@/content/site";

type Card = (typeof hero.cards)[number];

/** Icon tile, chart and glow colours per card. */
const looks: Record<Card["key"], { tile: string; edge: string; glow: string; chart: string; icon: ReactNode; visual: ReactNode }> = {
  ml: {
    tile: "from-brand to-violet",
    edge: "from-brand via-violet/40",
    glow: "xl:shadow-[0_24px_60px_-18px_rgba(124,92,255,0.6)]",
    chart: "text-lavender",
    icon: <path d="M12 4.2a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM5.6 15.4a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM18.4 15.4a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM10.9 8.3l-4.2 7.2M13.1 8.3l4.2 7.2M7.8 17.6h8.4" />,
    visual: (
      <>
        <path d="M2 26c8 0 9-12 17-12s8 7 15 7 9-15 20-16v25H2Z" fill="currentColor" stroke="none" opacity="0.16" />
        <path pathLength="100" className="hero-trace" d="M2 26c8 0 9-12 17-12s8 7 15 7 9-15 20-16" />
        <circle cx="54" cy="5" r="2.4" fill="currentColor" stroke="none" />
      </>
    ),
  },
  health: {
    tile: "from-[#0fa37f] to-mint",
    edge: "from-mint via-mint/30",
    glow: "xl:shadow-[0_24px_60px_-18px_rgba(52,227,176,0.5)]",
    chart: "text-mint",
    icon: <path d="M12 19.6S4 15 4 9.4A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 8 2.2c0 5.6-8 10.2-8 10.2ZM4.4 11.6h4l1.6-2.8 2.4 5 1.6-2.2h5.6" />,
    visual: (
      <>
        <path opacity="0.25" d="M1 18h13l3-4 3 4h4l4-14 5 24 4-10h18" />
        <path pathLength="100" className="hero-trace" d="M1 18h13l3-4 3 4h4l4-14 5 24 4-10h18" />
      </>
    ),
  },
  data: {
    tile: "from-[#1b8cff] to-cyan",
    edge: "from-cyan via-brand/50",
    glow: "xl:shadow-[0_24px_60px_-18px_rgba(70,211,255,0.5)]",
    chart: "text-cyan",
    icon: <path d="M12 4c3.9 0 7 1.2 7 2.7s-3.1 2.7-7 2.7-7-1.2-7-2.7S8.1 4 12 4ZM5 6.7v10.6C5 18.8 8.1 20 12 20s7-1.2 7-2.7V6.7M5 12c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7" />,
    visual: [14, 22, 17, 28, 24].map((h, i) => (
      <rect key={i} x={3 + i * 11} y={32 - h} width="7" height={h} rx="2" fill="currentColor" stroke="none" opacity={0.45 + i * 0.13} className="hero-bar" style={{ animationDelay: `${i * -0.7}s` }} />
    )),
  },
  cyber: {
    tile: "from-indigo to-lavender",
    edge: "from-lavender via-indigo/50",
    glow: "xl:shadow-[0_24px_60px_-18px_rgba(157,134,255,0.55)]",
    chart: "text-hero-eyebrow",
    icon: <path d="M12 3.6l7 2.6v5.2c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.2l7-2.6ZM8.9 11.9l2.2 2.2 4-4.2" />,
    visual: (
      <>
        <circle cx="40" cy="17" r="14" opacity="0.25" />
        <circle cx="40" cy="17" r="7" opacity="0.45" />
        <path pathLength="100" className="hero-trace" d="M40 3a14 14 0 1 1-14 14" />
        <circle cx="40" cy="17" r="2.4" fill="currentColor" stroke="none" />
      </>
    ),
  },
};

/**
 * From xl the cards float around the AI core. --u is one artwork pixel: the 1920×832 art is
 * `object-cover`, so it scales with whichever side is larger. --u, --hero-h and --card-w are set on `.hero` in globals.css.
 * On very wide screens the limits keep the cards clear of the header and the stats strip. Below xl they are a normal row or stack.
 */
const places: Record<Card["key"], string> = {
  ml: "xl:top-[calc(50%+6*var(--u))] xl:left-[calc(50%+388*var(--u)-var(--card-w))]",
  health: "xl:top-[max(calc(50%-205*var(--u)),120px)] xl:left-[min(calc(50%+590*var(--u)),calc(100%-24px-var(--card-w)))] xl:[--float-delay:-2.3s]",
  data: "xl:top-[min(calc(50%+232*var(--u)),calc(100%-160px))] xl:left-[calc(50%+48*var(--u))] xl:[--float-delay:-4.6s]",
  cyber: "xl:top-[min(calc(50%+122*var(--u)),calc(100%-160px))] xl:left-[min(calc(50%+500*var(--u)),calc(100%-24px-var(--card-w)))] xl:[--float-delay:-5.8s]",
};

export function HeroCards() {
  return (
    <ul role="list" aria-label="What our AI does" className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:px-6 xl:mt-0 xl:block xl:px-0">
      {hero.cards.map((c, i) => {
        const l = looks[c.key];
        return (
          <li key={c.key} style={{ animationDelay: `${700 + i * 180}ms` }} className={`animate-rise xl:absolute xl:w-(--card-w) ${places[c.key]}`}>
            <div className="hero-float h-full">
              {/* 1px gradient edge around a dark glass panel */}
              <Link href={c.href} className={`block h-full rounded-[22px] bg-linear-to-br to-white/10 p-px transition-[scale] duration-300 hover:scale-[1.04] motion-reduce:hover:scale-100 ${l.edge} ${l.glow}`}>
                <div className="flex h-full items-center gap-3.5 rounded-[21px] lg:gap-2.5 tall:gap-3.5 bg-navy-deep/95 p-3.5 lg:p-3 tall:p-3.5">
                  <span aria-hidden className={`flex size-12 shrink-0 lg:size-10 tall:size-12 items-center justify-center rounded-[14px] bg-linear-to-br text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] ${l.tile}`}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      {l.icon}
                    </svg>
                  </span>
                  <p className="min-w-0 flex-1">
                    <span className="block text-[15px] leading-[1.3] font-semibold text-white">{c.title}</span>
                    <span className="mt-0.5 block text-[12.5px] leading-[1.35] text-on-dark">{c.note}</span>
                  </p>
                  <svg aria-hidden width="48" height="28" viewBox="0 0 58 34" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 overflow-visible sm:max-xl:hidden ${l.chart}`}>
                    {l.visual}
                  </svg>
                </div>
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

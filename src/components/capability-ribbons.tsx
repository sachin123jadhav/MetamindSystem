"use client";

import { useState } from "react";
import { ribbons } from "@/content/site";
import { Icon } from "./ui";

type Item = { icon: string; label: string };

function Track({ items, separator, reverse, paused }: { items: Item[]; separator: string; reverse?: boolean; paused: boolean }) {
  // Content repeated so the -50% marquee loop is seamless.
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`flex w-max items-center gap-9 pr-9 ${reverse ? "animate-marquee-reverse" : "animate-marquee"} group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none`}
      style={paused ? { animationPlayState: "paused" } : undefined}
    >
      {loop.map((it, i) => (
        <div key={i} className="flex items-center gap-9">
          <span className="flex items-center gap-3.5">
            <Icon name={it.icon} size={40} />
            <span className="font-display text-[28px] leading-[normal] font-bold tracking-[0.04em] whitespace-nowrap text-white uppercase">{it.label}</span>
          </span>
          <Icon name={separator} size={22} />
        </div>
      ))}
    </div>
  );
}

export function CapabilityRibbons() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-label="What we work on" className="group relative h-[220px] overflow-hidden bg-surface lg:h-[300px]">
      <div aria-hidden className="absolute top-1/2 left-1/2 flex h-[84px] w-[2300px] -translate-x-1/2 -translate-y-1/2 rotate-3 items-center overflow-hidden bg-ink">
        <Track items={ribbons.back} separator="ribbon-separator-violet" reverse paused={paused} />
      </div>
      <div aria-hidden className="bg-cta-gradient absolute top-1/2 left-1/2 flex h-[84px] w-[2300px] -translate-x-1/2 -translate-y-1/2 -rotate-[2.5deg] items-center overflow-hidden">
        <Track items={ribbons.front} separator="ribbon-separator-white" paused={paused} />
      </div>
      <ul className="sr-only">
        {[...ribbons.front, ...ribbons.back].map((r) => (
          <li key={r.label}>{r.label}</li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="absolute right-4 bottom-3 rounded-full border border-ink/10 bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm motion-reduce:hidden lg:right-[60px] lg:bottom-5"
      >
        {paused ? "Play animation" : "Pause animation"}
      </button>
    </section>
  );
}

"use client";

import { useState } from "react";

/** Map of the Pune office. Google Maps loads only when the visitor asks for it. */
export function ContactMap({ embed, link }: { embed: string; link: string }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="relative isolate min-h-[260px] flex-1 overflow-hidden rounded-[28px] border-[1.5px] border-line bg-pill">
      {shown ? (
        // The pressed button is gone, so keyboard focus moves to the map.
        <iframe ref={(el) => el?.focus()} src={embed} title="Map of the Metamind Systems office in Kothrud, Pune" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="absolute inset-0 size-full border-0" />
      ) : (
        <>
          <svg aria-hidden viewBox="0 0 700 320" preserveAspectRatio="xMidYMid slice" fill="none" className="absolute inset-0 -z-10 size-full">
            <g stroke="#ffffff" strokeLinecap="round">
              <path d="M-20 90 720 40M-20 250 720 215M120 -20 175 340M560 -20 520 340" strokeWidth="14" />
              <path d="M-20 170 720 130M300 -20 330 340M430 -20 415 340M-20 310 720 290" strokeWidth="6" />
            </g>
            <path d="M-20 200C120 150 190 260 330 205S560 90 720 150" stroke="var(--color-cyan)" strokeOpacity="0.35" strokeWidth="18" />
          </svg>
          <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-5 p-6 text-center">
            <span aria-hidden className="bg-brand-gradient flex size-16 items-center justify-center rounded-full text-white shadow-[0_14px_30px_-8px_rgba(46,75,255,0.6)] ring-8 ring-brand/12">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="size-7">
                <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
            </span>
            <p className="font-heading text-xl leading-[1.3] font-bold text-ink">Our office in Kothrud, Pune</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => setShown(true)} className="h-12 cursor-pointer rounded-full bg-ink px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand focus-visible:outline-brand!">
                Show Google map
              </button>
              <a href={link} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center rounded-full border border-ink/15 bg-white px-6 text-[15px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-brand!">
                Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

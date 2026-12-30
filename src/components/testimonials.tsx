"use client";

import Image from "next/image";
import { useState } from "react";
import { testimonials } from "@/content/site";
import { LivePulse, NeuralField } from "./ai-motion";
import { Eyebrow, Icon, SplitHeading } from "./ui";

/**
 * Figma placeholders ("[Client quote]", "[Client logo]"). Rendered only in draft preview:
 * never publish without real, approved testimonials and logos.
 */
export function Testimonials() {
  const total = 3;
  const [index, setIndex] = useState(0);
  const items = [testimonials.featured, ...testimonials.cards.map((c) => ({ ...c, project: testimonials.featured.project }))];
  const f = items[index];

  return (
    <section aria-labelledby="testimonials-title" className="relative isolate overflow-hidden bg-navy py-20 lg:pt-[120px] lg:pb-[84px]">
      <Image src="/assets/sections/testimonials-backdrop.svg" alt="" width={1920} height={940} unoptimized className="absolute top-0 left-1/2 -z-10 h-full w-[1920px] max-w-none -translate-x-1/2 object-cover" />
      <NeuralField />
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[500px_1fr] lg:gap-0">
          <div>
            <Eyebrow>Testimonials</Eyebrow>
            <SplitHeading id="testimonials-title" first="Trusted by Teams" second="Building With AI" tone="dark" className="mt-[13px]" />
            <p className="mt-[22px] max-w-[420px] font-body text-[17px] leading-7 text-on-dark">
              Outcomes from organisations running Metamind Systems’ AI products and custom solutions — in their own words.
            </p>
            <div className="mt-10 flex items-center gap-3.5">
              <button type="button" aria-label="Previous testimonial" onClick={() => setIndex((i) => (i + total - 1) % total)} className="rounded-full">
                <Icon name="testimonials-prev" size={56} />
              </button>
              <button type="button" aria-label="Next testimonial" onClick={() => setIndex((i) => (i + 1) % total)} className="rounded-full">
                <Icon name="testimonials-next" size={56} />
              </button>
              <p className="ml-2.5 font-display leading-[normal]" aria-live="polite">
                <span className="text-[22px] font-bold text-white">{String(index + 1).padStart(2, "0")}</span>{" "}
                <span className="text-lg font-semibold text-on-dark-muted">/ {String(total).padStart(2, "0")}</span>
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <figure className="relative isolate overflow-hidden rounded-[28px] border-[1.5px] border-[#2c3a96] bg-navy-deep p-8 sm:col-span-2 lg:min-h-[340px] lg:p-10 lg:pb-[18px]">
              <span aria-hidden className="absolute -top-40 -right-[140px] -z-10 size-[360px] rounded-full bg-brand/14" />
              <span aria-hidden className="absolute -top-[60px] -right-[60px] -z-10 size-[180px] rounded-full bg-violet/16" />
              <div className="flex items-start justify-between">
                <span aria-hidden className="bg-brand-gradient flex size-14 items-start justify-center rounded-[18px] font-accent text-[56px] leading-[1.35] font-medium text-white italic">
                  “
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mint/14 px-3 py-1.5 text-xs leading-[normal] font-semibold text-mint">
                  <LivePulse size={6} />
                  {f.project}
                </span>
              </div>
              <blockquote className="mt-6 text-xl leading-[1.5] font-medium text-white lg:text-2xl lg:leading-9">{f.quote}</blockquote>
              <figcaption className="mt-5 flex items-center gap-4 border-t border-white/10 pt-5">
                <span aria-hidden className="flex size-[52px] items-center justify-center rounded-full bg-[linear-gradient(90deg,#0fa37f,#46d3ff)] text-base font-semibold text-white">
                  {f.initials}
                </span>
                <span>
                  <span className="block text-[17px] leading-[normal] font-semibold text-white">{f.name}</span>
                  <span className="mt-1 block text-sm leading-[normal] text-on-dark-muted">{f.role}</span>
                </span>
              </figcaption>
            </figure>
            {testimonials.cards.map((c, i) => (
              <figure key={i} className="rounded-3xl border border-white/10 bg-white/4 px-7 pt-3.5 pb-7">
                <span aria-hidden className={`block font-accent text-5xl leading-[1.33] font-medium italic ${c.tone === "brand" ? "text-brand-gradient" : "bg-[linear-gradient(90deg,#5b3cff,#9d86ff)] bg-clip-text text-transparent"}`}>
                  “
                </span>
                <blockquote className="-mt-1.5 max-w-[344px] text-base leading-[25px] text-[#dde2f5]">{c.quote}</blockquote>
                <figcaption className="mt-[34px] flex items-center gap-3">
                  <span
                    aria-hidden
                    className={`flex size-11 items-center justify-center rounded-full text-sm font-semibold text-white ${c.tone === "brand" ? "bg-brand-gradient" : "bg-[linear-gradient(90deg,#5b3cff,#9d86ff)]"}`}
                  >
                    {c.initials}
                  </span>
                  <span>
                    <span className="block text-[15px] leading-[normal] font-semibold text-white">{c.name}</span>
                    <span className="mt-1 block text-[13px] leading-[normal] text-on-dark-muted">{c.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-[70px] flex flex-col gap-6 border-t border-white/8 pt-6 lg:flex-row lg:items-center lg:gap-0">
          <p className="w-[130px] shrink-0 text-xs leading-[normal] font-semibold tracking-[0.1em] text-on-dark-muted">TRUSTED BY</p>
          <ul className="grid flex-1 grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: testimonials.logos }, (_, i) => (
              <li key={i} className="flex h-[52px] items-center justify-center rounded-[14px] border border-dashed border-white/18 bg-white/3 text-[13px] font-medium text-on-dark-faint">
                [Client logo]
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

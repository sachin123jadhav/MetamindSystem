"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { industries, routes } from "@/content/site";
import { ArrowPill, Icon } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

export function IndustriesCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ index: 0, thumb: 1 / 3, offset: 0, atStart: true, atEnd: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const step = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 392;
    const thumb = Math.min(1, el.clientWidth / el.scrollWidth);
    setState({
      index: Math.min(industries.length - 1, Math.round(el.scrollLeft / (step + 24))),
      thumb,
      offset: max > 0 ? (el.scrollLeft / max) * (1 - thumb) : 0,
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft >= max - 2,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el || (dir === 1 ? state.atEnd : state.atStart)) return;
    const step = ((el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 392) + 24;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="industries" aria-labelledby="industries-title" className="overflow-x-clip pt-[78px] pb-[120px]">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-[30px] bg-white py-1.5 pr-4 pl-2 shadow-[0_4px_16px_-8px_rgba(31,61,242,0.25)]">
              <span aria-hidden className="bg-hero-button size-[18px] rounded-full shadow-[0_0_0_1px_#c9d3ff,inset_0_0_0_5px_#ffffff]" />
              <span className="font-display text-[15px] leading-[normal] font-semibold tracking-[0.03em] text-[#16181d] uppercase">Industries We Serve</span>
            </p>
            <h2 id="industries-title" className="mt-[15px] font-display text-[36px] leading-[1.12] font-semibold tracking-[-0.5px] text-ink md:text-[46px] xl:text-[58px]">
              <span className="block">Applied AI Built for Every Sector,</span>
              <span className="-mt-1.5 block font-accent font-medium tracking-normal text-indigo italic">Delivered With Evidence</span>
            </h2>
            <p className="mt-7 max-w-[600px] font-body text-[17px] leading-[1.6] text-muted">
              Production AI systems across the sectors where accuracy, compliance and scale matter most.
            </p>
          </div>
          <div className="flex gap-3.5">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-disabled={state.atStart}
              aria-controls="industries-track"
              aria-label="Previous industries"
              className="rounded-full transition-opacity aria-disabled:opacity-50"
            >
              <Icon name="carousel-prev" size={60} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-disabled={state.atEnd}
              aria-controls="industries-track"
              aria-label="Next industries"
              className="rounded-full transition-opacity aria-disabled:opacity-50"
            >
              <Icon name="carousel-next" size={60} />
            </button>
          </div>
        </div>

        <ul
          id="industries-track"
          ref={track}
          onScroll={measure}
          tabIndex={0}
          aria-label="Industries"
          className="mt-12 lg:mt-[69px] mr-[calc(50%-50vw)] flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pr-6 [scrollbar-width:none] motion-reduce:scroll-auto lg:pr-[300px] [&::-webkit-scrollbar]:hidden"
        >
          {industries.map((ind, i) => (
            <li key={ind.slug} className="relative h-[480px] w-[300px] shrink-0 snap-start overflow-hidden rounded-[28px] bg-ink sm:w-[392px]">
              <Image src={`/assets/industries/${ind.slug}.jpg`} alt={ind.alt} fill sizes="392px" className="object-cover" />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.45)_0%,rgba(6,10,34,0.05)_22%,rgba(6,10,34,0.10)_50%,rgba(6,10,34,0.95)_100%)]"
              />
              <span className="absolute top-6 left-6 rounded-full border border-white/28 bg-white/16 px-3.5 py-[7px] text-[13px] leading-[normal] font-semibold text-white backdrop-blur-[16px]">
                {pad(i + 1)} / {pad(industries.length)}
              </span>
              <span aria-hidden className="absolute top-6 right-6 flex size-14 items-center justify-center rounded-full border border-white/28 bg-white/16 backdrop-blur-[16px]">
                <Image src={`/assets/industries/icon-${ind.slug}.svg`} alt="" width={56} height={56} unoptimized className="max-w-none" />
              </span>
              <div className="absolute inset-x-7 bottom-7">
                <h3 className="font-display text-[26px] leading-[33px] font-semibold text-white sm:text-[30px] sm:whitespace-nowrap">{ind.title}</h3>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <p className="max-w-[262px] font-body text-[15px] leading-[22px] text-[#c9d0e8]">{ind.body}</p>
                  <Icon name="arrow-button-white" size={52} className="mb-[-2px]" />
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-[48px] flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4" aria-hidden>
            <span className="text-[15px] font-semibold text-ink">{pad(state.index + 1)}</span>
            <span className="relative h-1 w-[200px] overflow-hidden rounded bg-ink/10 sm:w-[280px]">
              <span
                className="bg-brand-gradient absolute inset-y-0 rounded transition-[left] duration-200"
                style={{ width: `${state.thumb * 100}%`, left: `${state.offset * 100}%` }}
              />
            </span>
            <span className="text-[15px] font-medium text-subtle">{pad(industries.length)}</span>
          </div>
          <ArrowPill href={routes.industries} arrow="arrow-circle-48" size={48} className="pl-7 text-base shadow-[0_10px_24px_rgba(11,21,48,0.22)]">
            View All Industries
          </ArrowPill>
        </div>
      </div>
    </section>
  );
}

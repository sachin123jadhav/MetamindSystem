import Image from "next/image";
import type { ReactNode } from "react";
import { kumbh, routes } from "@/content/site";
import { ArrowPill, Eyebrow, Icon, SplitHeading, hoverLiftDark } from "./ui";
import { VideoPopup } from "./video-popup";

/** 24×24 line icons in card order: shield, search, tent. */
const icons: ReactNode[] = [
  <path key="shield" d="M12 3l7.5 2.8v5.4c0 4.6-3 8-7.5 9.8-4.5-1.8-7.5-5.2-7.5-9.8V5.8L12 3ZM8.8 11.8l2.3 2.3 4.2-4.4" />,
  <path key="search" d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13ZM15.2 15.2 20 20M10.5 7.4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4ZM7.4 14a3.2 3.2 0 0 1 6.2 0" />,
  <path key="tent" d="M12 5 3 19.5h18L12 5ZM12 5l-1.4-2M12 5l1.4-2M12 12l-3.6 7.5M12 12l3.6 7.5" />,
];
const tiles = ["from-brand to-violet", "from-[#0fa37f] to-mint", "from-[#1b8cff] to-cyan"];

const zoom = "object-cover transition-[scale] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/* The source photos have two rounded corners baked in (the third is mirrored); these frames are rounder, so the baked corners never show. */
const leaf = "rounded-tl-[28%_26%] rounded-br-[28%_26%] rounded-tr-2xl rounded-bl-2xl";
const leafMirrored = "rounded-tr-[28%_26%] rounded-bl-[28%_26%] rounded-tl-2xl rounded-br-2xl";

/** "Empowering Kumbh 2025 with Smart Digital Solutions": the inauguration video in a popup, and the way to /kumbh2025. */
export function KumbhSection() {
  const { video, photos } = kumbh;
  return (
    <section id="kumbh-2025" aria-labelledby="kumbh-title" className="relative isolate overflow-hidden bg-navy py-20 lg:py-[110px]">
      {/* The tent city, faded into the navy */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[760px] [mask-image:linear-gradient(180deg,#000_20%,transparent)]">
        <Image src="/assets/kumbh/tent-city.jpg" alt="" fill sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,10,34,0.92)_0%,rgba(6,10,34,0.7)_55%,rgba(46,75,255,0.35)_100%)]" />
      </div>
      <div aria-hidden className="absolute -right-40 -bottom-52 -z-10 size-[620px] rounded-full bg-violet/25 blur-[140px]" />

      <div className="container-site">
        <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>{kumbh.eyebrow}</Eyebrow>
            <SplitHeading id="kumbh-title" first={kumbh.title[0]} second={kumbh.title[1]} tone="dark" className="mt-4" />
            <p className="mt-4 max-w-[640px] font-body text-lg text-balance leading-[1.6] text-on-dark-soft">{kumbh.body}</p>
          </div>
          <ArrowPill href={routes.kumbh} variant="light" className="self-start text-[15px] lg:self-end">
            <span>
              {kumbh.cta}
              <span className="sr-only"> about our Kumbh 2025 solutions</span>
            </span>
          </ArrowPill>
        </div>

        <div className="reveal mt-10 grid gap-5 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_270px]">
          <div className="rounded-[32px] bg-linear-to-br from-cyan via-brand to-violet p-[2px] shadow-[0_30px_90px_-30px_rgba(70,211,255,0.55)]">
            <VideoPopup
              id={video.id}
              title={video.title}
              credit={video.credit}
              label={`${video.label}: ${video.title}`}
              className="group/video relative block size-full cursor-pointer overflow-hidden rounded-[30px] bg-navy-deep text-left sm:aspect-video"
            >
              {/* On phones the caption sits below the picture, so it never meets the play button. */}
              <span className="relative isolate block aspect-video overflow-hidden sm:absolute sm:inset-0 sm:aspect-auto">
                <Image src={video.poster} alt="" fill sizes="(min-width: 1024px) 1030px, 100vw" className={`-z-10 ${zoom} group-hover/video:scale-105 motion-reduce:group-hover/video:scale-100`} />
                <span aria-hidden className="absolute inset-0 -z-10 bg-navy/20 sm:bg-transparent sm:bg-[linear-gradient(180deg,rgba(6,10,34,0.2)_0%,rgba(6,10,34,0.2)_30%,rgba(6,10,34,0.85)_60%,rgba(6,10,34,0.95)_100%)] lg:bg-[linear-gradient(180deg,rgba(6,10,34,0.25)_0%,rgba(6,10,34,0.15)_45%,rgba(6,10,34,0.85)_84%,rgba(6,10,34,0.92)_100%)]" />
                <span className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center sm:size-24">
                  <span aria-hidden className="absolute inset-3 animate-live-pulse rounded-full bg-white/50 motion-reduce:hidden" />
                  <span className="bg-brand-gradient relative flex size-full items-center justify-center rounded-full text-white shadow-[0_0_0_8px_rgba(255,255,255,0.18),0_20px_50px_rgba(46,75,255,0.6)] transition-[scale] duration-300 group-hover/video:scale-110 motion-reduce:transition-none">
                    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="ml-1 size-8 sm:size-10">
                      <path d="M7 4.8c0-1 1.1-1.6 2-1.1l11 7.2c.8.5.8 1.7 0 2.2L9 20.3c-.9.5-2-.1-2-1.1V4.8Z" />
                    </svg>
                  </span>
                </span>
              </span>
              <span className="block p-5 sm:absolute sm:inset-x-8 sm:bottom-7 sm:p-0">
                <span className="block font-display text-sm leading-[normal] font-semibold tracking-[0.08em] text-cyan uppercase">{video.label}</span>
                <span className="mt-1.5 block font-heading text-lg leading-[1.3] font-bold text-white sm:text-[26px]">{video.title}</span>
              </span>
            </VideoPopup>
          </div>

          <ul className="grid grid-cols-3 gap-3 sm:gap-5 lg:grid-cols-1">
            {photos.map((p, i) => (
              <li key={p.src} className={`group/photo relative aspect-square overflow-hidden border border-white/20 bg-navy-deep lg:aspect-auto lg:min-h-[180px] ${i === 2 ? leafMirrored : leaf}`}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 270px, 33vw" className={`object-top ${zoom} group-hover/photo:scale-105 motion-reduce:group-hover/photo:scale-100`} />
              </li>
            ))}
          </ul>
        </div>

        <ol className="reveal mt-5 grid gap-5 lg:grid-cols-3">
          {kumbh.solutions.map((s, i) => (
            <li key={s.title} className={`group/card relative isolate flex flex-col overflow-hidden rounded-[28px] border-[1.5px] border-navy-line bg-navy-deep p-7 sm:p-8 ${hoverLiftDark}`}>
              <span aria-hidden className={`absolute -top-24 -right-24 -z-10 size-56 rounded-full bg-linear-to-br opacity-25 blur-3xl transition-opacity duration-500 group-hover/card:opacity-50 ${tiles[i]}`} />
              <div aria-hidden className="flex items-center justify-between">
                <span className={`flex size-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] ${tiles[i]}`}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {icons[i]}
                  </svg>
                </span>
                <span className="font-display text-[52px] leading-none font-bold text-white/12">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-heading text-[21px] leading-[1.3] font-bold text-white">{s.title}</h3>
              <p className="mt-3 font-body text-base leading-[26px] text-on-dark">{s.body}</p>
              <ul className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15px] leading-[1.5] text-on-dark-soft">
                    <Icon name="check-cyan" size={20} className="mt-0.5" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

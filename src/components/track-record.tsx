import type { ReactNode } from "react";
import { trackRecord } from "@/content/site";
import { SectionChip, SplitHeading, hoverLiftLight } from "./ui";

type Card = (typeof trackRecord.cards)[number];

/** 24×24 line icons, drawn for this section (not from Figma). */
const icons: Record<Card["key"], ReactNode> = {
  // Three linked partners
  mou: <path d="M12 8.5v3M9.8 13.2l-2.6 2.3M14.2 13.2l2.6 2.3M12 3a2.7 2.7 0 1 1 0 5.4A2.7 2.7 0 0 1 12 3ZM5.4 15a2.7 2.7 0 1 1 0 5.4 2.7 2.7 0 0 1 0-5.4ZM18.6 15a2.7 2.7 0 1 1 0 5.4 2.7 2.7 0 0 1 0-5.4Z" />,
  // Graduation cap
  training: <path d="M2.5 9.2 12 5l9.5 4.2L12 13.4 2.5 9.2ZM6.5 11.2v4.6c1.5 1.4 3.3 2.1 5.5 2.1s4-.7 5.5-2.1v-4.6M21.5 9.2v5.3" />,
  // Shield with a check
  kumbh: <path d="M12 3l7.5 2.8v5.4c0 4.6-3 8-7.5 9.8-4.5-1.8-7.5-5.2-7.5-9.8V5.8L12 3ZM8.8 11.8l2.3 2.3 4.2-4.4" />,
  // Folded map
  land: <path d="M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20V6.5ZM9 4v13.5M15 6.5V20" />,
};

/** The three parties to the MoU, linked. Decorative (the card title names them), so it is left out where it cannot fit. */
function PartnerLink() {
  return (
    <div aria-hidden className="flex w-full max-w-[460px] items-center max-[374px]:hidden">
      {["BEL", "Persistent", "Metamind"].map((name, i) => (
        <div key={name} className={`flex items-center ${i ? "flex-1" : ""}`}>
          {i > 0 && <span className="h-px min-w-3 flex-1 bg-linear-to-r from-brand to-cyan" />}
          <span className="flex items-center gap-1.5 rounded-full border border-white/16 bg-white/8 px-2.5 py-2 text-xs leading-[normal] font-semibold text-white sm:gap-2 sm:px-4 sm:text-[13px]">
            <span className="size-1.5 rounded-full bg-cyan" />
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Abstract land-parcel lines behind the land records card. */
function ParcelMap() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 320 260"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="absolute inset-y-0 right-0 -z-10 hidden h-full w-2/5 text-brand/25 [mask-image:linear-gradient(90deg,transparent,#000_70%)] sm:block lg:w-[24%] xl:w-[46%]"
    >
      <path d="M150 90 208 74l22 52-60 20Z" className="fill-brand/8" />
      <path d="M230 126 296 104l24 50-70 26Z" className="fill-violet/10" />
      <path d="M60 0l34 108-54 18 42 134M94 108l56-18L122 0M150 90l58-16L186 0M208 74l64-20L254 0M272 54l48-14M272 54l24 50M230 126l-22-52M230 126l66-22 24-10M170 146l60-20 20 54-62 22ZM170 146l-20-56M170 146l-62 22-14-60M108 168l28 92M188 202l20 58M250 180l28 80M250 180l70-26" />
      <circle cx="190" cy="110" r="5" className="fill-brand stroke-white" strokeWidth="2" />
    </svg>
  );
}

// Tablet: wide, two halves, wide. Desktop: 7 + 5, then 5 + 7.
const spans: Record<Card["key"], string> = {
  mou: "md:col-span-2 lg:col-span-7",
  training: "lg:col-span-5",
  kumbh: "lg:col-span-5",
  land: "md:col-span-2 lg:col-span-7",
};

function RecordCard({ card }: { card: Card }) {
  const dark = card.key === "mou";
  return (
    <li
      className={`group/record relative isolate flex flex-col overflow-hidden rounded-[28px] border-[1.5px] p-7 sm:p-9 ${spans[card.key]} ${
        dark
          ? "border-brand/50 bg-ink shadow-[0_24px_48px_rgba(46,75,255,0.28)] transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] [will-change:translate] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_rgba(46,75,255,0.4)] motion-reduce:hover:translate-y-0"
          : `border-line bg-surface ${hoverLiftLight}`
      }`}
    >
      {dark && (
        <>
          <span aria-hidden className="absolute -top-[180px] -right-[110px] -z-10 size-[400px] rounded-full bg-brand/20 transition-transform duration-700 group-hover/record:scale-110 motion-reduce:group-hover/record:scale-100" />
          <span aria-hidden className="absolute -top-[90px] -right-[60px] -z-10 size-[230px] rounded-full bg-violet/20" />
        </>
      )}
      {card.key === "land" && <ParcelMap />}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
        <span aria-hidden className="bg-brand-gradient flex size-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-[0_10px_24px_-6px_rgba(46,75,255,0.5)]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            {icons[card.key]}
          </svg>
        </span>
        {dark && <PartnerLink />}
      </div>
      <h3 className={`mt-6 font-heading font-bold ${dark ? "text-[26px] leading-[1.2] text-white sm:text-[32px]" : "text-2xl leading-[1.25] text-ink"} ${card.key === "land" ? "sm:max-w-[440px]" : ""}`}>{card.title}</h3>
      <p className={`mt-3 mb-6 font-body text-base leading-[26px] ${dark ? "max-w-[600px] text-on-dark" : "text-muted"} ${card.key === "land" ? "sm:max-w-[400px]" : ""}`}>{card.body}</p>
      <ul aria-label={`${card.title} highlights`} className="mt-auto flex flex-wrap gap-2">
        {card.tags.map((tag) => (
          <li key={tag} className={`rounded-full px-3 py-1.5 text-xs leading-[normal] font-semibold ${dark ? "border border-white/14 bg-white/8 text-white" : "border border-brand/15 bg-white text-brand"}`}>
            {tag}
          </li>
        ))}
      </ul>
    </li>
  );
}

export function TrackRecord() {
  return (
    <section aria-labelledby="track-record-title" className="bg-white py-20 lg:py-[120px]">
      <div className="container-site">
        <div className="reveal grid gap-8 lg:grid-cols-[minmax(0,800px)_minmax(320px,1fr)]">
          <div>
            <SectionChip>Track record</SectionChip>
            <SplitHeading id="track-record-title" first="Trusted Where" second="It Matters Most" className="mt-[17px]" />
          </div>
          <p className="max-w-[520px] font-body text-[17px] leading-7 text-muted lg:pt-[76px]">
            Our AI practice is built on years of delivering technology for government bodies, public-sector undertakings and institutions, where reliability and security are not optional.
          </p>
        </div>

        <ul className="reveal mt-12 grid gap-6 md:grid-cols-2 lg:mt-[58px] lg:grid-cols-12">
          {trackRecord.cards.map((c) => (
            <RecordCard key={c.key} card={c} />
          ))}
        </ul>

        <div className="reveal mt-14 lg:mt-16">
          <h3 className="flex items-center gap-5 text-center text-xs leading-[normal] font-semibold tracking-[0.1em] text-subtle uppercase">
            <span aria-hidden className="h-px flex-1 bg-linear-to-r from-transparent to-brand/30" />
            Clients and associations
            <span aria-hidden className="h-px flex-1 bg-linear-to-l from-transparent to-brand/30" />
          </h3>
          {/* 1px gaps over the line colour draw the dividers. */}
          <ul className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3 xl:grid-cols-6">
            {trackRecord.clients.map((c) => (
              <li key={c} className="flex min-h-[96px] items-center justify-center bg-white px-4 py-5 text-center font-heading text-[15px] leading-[1.35] font-semibold text-balance text-ink">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

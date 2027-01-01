import Image from "next/image";
import { capabilities, routes } from "@/content/site";
import { ArrowPill, SectionChip, SplitHeading, hoverLiftLight } from "./ui";

export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="bg-surface py-8 lg:py-12">
      <div className="container-site">
        <div className="reveal grid gap-8 lg:grid-cols-[minmax(0,800px)_minmax(320px,1fr)]">
          <div>
            <SectionChip>Capabilities</SectionChip>
            <SplitHeading id="capabilities-title" first="What We Do —" second="End-to-End AI Services" className="mt-[17px]" />
          </div>
          <div className="lg:pt-[76px]">
            <p className="max-w-[520px] font-body text-lg leading-[29px] text-muted">
              From research to production and beyond, engineered for performance, data security and long-term reliability.
            </p>
            <ArrowPill href={routes.services} className="mt-[22px] text-[15px]">
              View All Services
            </ArrowPill>
          </div>
        </div>

        <ul className="reveal mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li key={c.n} className={`group/cap rounded-[28px] border-[1.5px] border-line bg-white p-5 shadow-[0_14px_36px_rgba(11,21,48,0.06)] lg:min-h-[538px] ${hoverLiftLight}`}>
              <div className="relative overflow-hidden rounded-[18px]">
                <Image src={`/assets/sections/${c.art}.svg`} alt={c.artAlt} width={384} height={210} unoptimized className="h-auto w-full transition-[scale] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover/cap:scale-[1.04] motion-reduce:scale-100" />
                {/* AI scan pass across the diagram on hover */}
                <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(70,211,255,0.28),transparent)] opacity-0 transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.33,1,0.68,1)] [will-change:translate] group-hover/cap:translate-x-[430%] group-hover/cap:opacity-100 motion-reduce:hidden" />
              </div>
              <div className="px-2 pt-7 pb-2">
                <p className="flex items-center gap-3.5 font-display text-base leading-5 font-bold text-brand">
                  {c.n}
                  <span aria-hidden className="h-0.5 w-7 bg-brand/40" />
                </p>
                <h3 className="mt-1.5 font-heading text-[22px] leading-[1.27] md:text-[30px] md:leading-[38px] font-bold text-ink">{c.title}</h3>
                <p className="mt-2.5 font-body text-[15px] leading-6 text-muted">{c.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${c.title} focus areas`}>
                  {c.chips.map((chip) => (
                    <li key={chip} className="rounded-full bg-pill px-3 py-1.5 text-xs leading-[normal] font-semibold text-brand">
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

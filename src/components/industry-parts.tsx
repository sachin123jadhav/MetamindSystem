import Image from "next/image";
import Link from "next/link";
import { industries, routes } from "@/content/site";
import { industrySteps } from "@/content/industries";
import { Icon, SplitHeading, hoverLiftDark } from "./ui";

export type Industry = (typeof industries)[number];

/** The white line icon drawn for each industry card. */
export function IndustryIcon({ slug, size = 56 }: { slug: string; size?: number }) {
  return <Image src={`/assets/industries/icon-${slug}.svg`} alt="" width={size} height={size} unoptimized className="max-w-none" />;
}

/** Photo card linking to an industry page. */
export function IndustryCard({ industry: ind, index }: { industry: Industry; index: number }) {
  return (
    <li className="group/ind relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[28px] bg-navy p-6 shadow-[0_18px_40px_-18px_rgba(11,21,48,0.5)] transition-[translate,box-shadow] duration-300 [will-change:translate] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgba(46,75,255,0.6)] motion-reduce:hover:translate-y-0 sm:p-7 lg:min-h-[380px]">
      <Image
        src={`/assets/industries/${ind.slug}.jpg`}
        alt=""
        fill
        sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw"
        className="-z-20 object-cover transition-[scale] duration-700 group-hover/ind:scale-106 motion-reduce:transition-none motion-reduce:group-hover/ind:scale-100"
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,10,34,0.4)_0%,rgba(6,10,34,0.45)_22%,rgba(6,10,34,0.88)_46%,rgba(6,10,34,0.96)_78%)]" />
      <div aria-hidden className="absolute inset-x-6 top-6 flex items-center justify-between">
        <span className="flex size-14 items-center justify-center rounded-full border border-white/28 bg-[rgba(18,24,56,0.6)]">
          <IndustryIcon slug={ind.slug} />
        </span>
        <span className="rounded-full border border-white/28 bg-[rgba(18,24,56,0.6)] px-3 py-1.5 text-[13px] leading-[normal] font-semibold text-white">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-24 font-heading text-[22px] leading-[1.25] font-bold text-white sm:text-2xl">
        {/* The link covers the whole card. */}
        <Link href={routes.industry(ind.slug)} className="after:absolute after:inset-0 after:rounded-[28px]">
          {ind.title}
        </Link>
      </h3>
      <p className="mt-2 font-body text-base leading-6 text-on-dark-soft">{ind.body}</p>
      <span aria-hidden className="mt-4 flex items-center gap-2 text-[15px] font-semibold text-cyan">
        Explore
        <span className="transition-[translate] duration-300 group-hover/ind:translate-x-1.5 motion-reduce:transition-none">→</span>
      </span>
    </li>
  );
}

/** "How every project runs": the three steps from the FAQ. */
export function IndustrySteps() {
  return (
    <section aria-labelledby="steps-title" className="relative isolate overflow-hidden bg-navy py-8 lg:py-12">
      <Image src="/assets/sections/about-backdrop.svg" alt="" fill unoptimized className="-z-10 object-cover" />
      <div className="container-site">
        <SplitHeading id="steps-title" first="How every" second="project runs" tone="dark" />
        <ol className="reveal mt-6 grid gap-5 md:grid-cols-3 lg:mt-8">
          {industrySteps.map((s, i) => (
            <li key={s.title} className={`relative rounded-3xl border-[1.5px] border-navy-line bg-navy-deep p-6 sm:p-7 ${hoverLiftDark}`}>
              <div className="flex items-center justify-between gap-4">
                <span aria-hidden className="text-step-gradient font-display text-[48px] leading-none font-bold">0{i + 1}</span>
                <Icon name="check-cyan" size={24} />
              </div>
              <h3 className="mt-4 font-heading text-xl leading-[1.3] font-bold text-white">{s.title}</h3>
              <p className="mt-2 font-body text-base leading-[26px] text-on-dark">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

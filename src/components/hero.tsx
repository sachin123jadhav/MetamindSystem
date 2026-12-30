import Image from "next/image";
import Link from "next/link";
import { hero, impact } from "@/content/site";
import { HeroCards } from "./hero-cards";
import { HeroFx } from "./hero-fx";
import { HeroMedia } from "./hero-media";
import { HeroSparkles } from "./hero-sparkles";
import { Icon } from "./ui";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero relative isolate overflow-hidden bg-navy lg:flex lg:min-h-(--hero-h) lg:flex-col lg:justify-center">
      {/* Figma: "AI Hero Video – vector + Healthcare AI (GIF loop)". First frame as the instant image;
          HeroMedia layers the looping video over it on desktop. */}
      <Image
        src="/assets/hero/hero-ai-core-bg.png"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover object-[72%_center] opacity-30 xl:object-center xl:opacity-100"
      />
      <HeroMedia />
      <HeroFx />
      <HeroSparkles />
      <div className="container-site pt-[104px] pb-[100px] lg:pt-[116px] lg:pb-[84px]">
        <div className="@container flex flex-col gap-3 lg:px-6 tall:gap-[19px]">
          <p className="flex animate-rise items-center gap-3 font-display text-sm font-semibold uppercase leading-[1.6] text-hero-eyebrow sm:text-[17px]">
            <span aria-hidden className="h-0.5 w-10 animate-[rise_0.9s_cubic-bezier(0.33,1,0.68,1)_both] bg-hero-eyebrow" />
            {hero.eyebrow}
          </p>
          {/* Always the two authored lines (owner, 2026-12-30): the size follows the column width (cqi), so the longer line never wraps. From lg it fills 60% of the column (owner). Phones use sentence case, which is narrower, so the letters can be larger. */}
          <h1 id="hero-title" className="font-heading text-[4.9cqi] font-bold leading-[1.15] sm:text-[4.1cqi] sm:uppercase lg:text-[2.62cqi]">
            {hero.title.map((line, i) => (
              <span key={i} className="block animate-rise" style={{ animationDelay: `${80 + i * 180}ms` }}>
                {/* Two spans because the rise and the shine each set `animation`. */}
                <span className="text-hero-gradient hero-shine" style={{ animationDelay: `${1.2 + i * 0.25}s` }}>
                  {line}
                </span>
                {i < hero.title.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p className="max-w-[520px] animate-rise py-0.5 font-body [animation-delay:420ms] text-base leading-[1.5] text-hero-copy sm:max-xl:max-w-[720px] sm:tall:text-lg sm:tall:leading-[1.6]">{hero.body}</p>
          <div className="flex animate-rise flex-wrap gap-2.5 pt-2 [animation-delay:560ms] tall:py-[21px]">
            <Link
              href={hero.primary.href}
              className="bg-hero-button hero-sheen group relative overflow-hidden inline-flex h-12 tall:h-[55.6px] items-center gap-2 rounded-[40px] px-7 font-display text-base font-semibold leading-[1.6] text-white shadow-[0_10px_25px_-10px_rgba(31,61,242,0.67)] transition-transform hover:-translate-y-0.5"
            >
              {hero.primary.label}
              <Icon name="arrow-up-right-sm" size={14} className="transition-transform group-hover:rotate-45" />
            </Link>
            <Link
              href={hero.secondary.href}
              className="group inline-flex h-12 tall:h-[55.6px] items-center gap-2 rounded-[40px] border border-white/55 bg-white/8 px-7 font-display text-base font-semibold leading-[1.6] text-white transition-colors hover:bg-white/14"
            >
              {hero.secondary.label}
              <Icon name="arrow-right-sm" size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
        <HeroCards />
      </div>
    </section>
  );
}

export function ImpactStrip() {
  return (
    <div className="container-site relative z-10 -mt-[60px]">
      <div className="animate-rise overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_24px_60px_rgba(11,21,48,0.16)] [animation-delay:450ms] lg:grid lg:h-[132px] lg:grid-cols-[320px_1fr] xl:grid-cols-[400px_1fr]">
        <div className="bg-cta-gradient relative flex h-[132px] items-center gap-4 overflow-hidden px-8 lg:px-5 xl:px-8">
          <span aria-hidden className="absolute -top-[60px] left-[280px] size-[200px] rounded-full bg-white/10" />
          <span aria-hidden className="absolute top-10 left-[330px] size-[120px] rounded-full bg-white/10" />
          <Icon name="impact-ai" size={52} className="relative shrink-0" />
          <div className="relative">
            <p className="max-w-[250px] font-heading text-2xl font-bold leading-[26px] lg:text-[22px] xl:text-2xl text-white">{impact.title}</p>
            <p className="mt-2 text-sm leading-[normal] text-[#dde2ff]">{impact.subtitle}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {impact.stats.map((s, i) => (
            <div
              key={s.label}
              className={`relative flex items-center gap-3 py-6 pr-4 pl-6 lg:py-0 lg:pr-1 lg:pl-5 xl:pl-9 ${i > 0 ? "lg:before:absolute lg:before:top-8 lg:before:left-0 lg:before:h-[68px] lg:before:w-px lg:before:bg-line" : ""} ${i % 2 ? "max-lg:border-l max-lg:border-line" : ""} ${i > 1 ? "max-lg:border-t max-lg:border-line" : ""}`}
            >
              <dt>
                <span className="block text-sm leading-[normal] font-semibold text-ink">{s.label}</span>
                <span className="mt-[5px] block text-xs leading-[normal] text-subtle">{s.note}</span>
              </dt>
              <dd className="text-brand-gradient order-first font-display text-5xl leading-[52px] font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

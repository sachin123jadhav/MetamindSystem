import Image from "next/image";
import Link from "next/link";
import { MouLogos, Projects, WhatWeDo } from "@/components/about-sections";
import { Board } from "@/components/board";
import { Customers } from "@/components/customers";
import { Glyph, type GlyphName } from "@/components/glyph";
import { OfficeLink } from "@/components/office-link";
import { PageHero } from "@/components/page-hero";
import { FooterSpacer, Icon, SplitHeading, hoverLiftDark, hoverLiftLight } from "@/components/ui";
import { aboutPage, pageMetadata } from "@/content/pages";
import { industries, partnership, productLinks, routes, services } from "@/content/site";

export const metadata = pageMetadata(aboutPage);

const tile = "flex size-14 items-center justify-center rounded-2xl";

/** Counted from the site's own lists, except the two offices (`contact` in site.ts). `tone` colours the icon and the glow. */
const facts: { value: number; label: string; note: string; href: string; glyph: GlyphName; tone: string }[] = [
  { value: industries.length, label: "Industries we serve", note: "From healthcare to government", href: routes.industries, glyph: "building", tone: "from-brand to-violet" },
  { value: services.length, label: "Services", note: "AI, software and cyber security", href: routes.services, glyph: "code", tone: "from-[#0b6fd6] to-brand" },
  { value: productLinks.length, label: "Products", note: productLinks.map((p) => p.label).join(", "), href: routes.products, glyph: "layers", tone: "from-indigo to-[#a13fe0]" },
  { value: 2, label: "Offices", note: "Pune, India and Texas, USA", href: "#offices-title", glyph: "pin", tone: "from-[#0a7f78] to-[#0b6fd6]" },
];

function HeroPhoto() {
  const { photo } = partnership;
  return (
    <figure className="relative animate-rise [animation-delay:200ms]">
      <span aria-hidden className="absolute -inset-6 -z-10 rounded-full bg-brand/30 blur-3xl" />
      <div className="island-ring animate-none! relative isolate rounded-[28px] p-[3px]">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[25px] bg-ink">
          <Image src={photo.src} alt={photo.alt} fill preload sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
        </div>
      </div>
      <figcaption className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/25 bg-navy/80 px-3.5 py-2 text-[13px] leading-[normal] font-semibold text-white">
        <span aria-hidden className="size-2 rounded-full bg-cyan" />
        {photo.caption}
      </figcaption>
    </figure>
  );
}

export default function AboutPage() {
  const { intro, quote, mission, vision, values } = aboutPage;
  const [lead, ...rest] = intro.paragraphs;
  return (
    <>
      <PageHero name="About Us" title={aboutPage.title} tagline={aboutPage.tagline} body={aboutPage.body} actions={aboutPage.actions} visual={<HeroPhoto />} />

      {/* -mt-px: the hero can end on part of a pixel, which would show as a thin line. */}
      <div className="relative -mt-px bg-[linear-gradient(var(--color-navy)_50%,#fff_50%)]">
        <ul aria-label="Metamind Systems in numbers" className="container-site grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {facts.map((f) => (
            <li key={f.label} className={`group/fact relative isolate overflow-hidden rounded-3xl border-[1.5px] border-line bg-white p-4 shadow-[0_18px_40px_-16px_rgba(11,21,48,0.3)] sm:p-6 ${hoverLiftLight}`}>
              <span aria-hidden className={`absolute -top-16 -right-16 -z-10 size-44 rounded-full bg-linear-to-br opacity-12 blur-2xl transition-opacity duration-300 group-hover/fact:opacity-30 ${f.tone}`} />
              <span aria-hidden className={`absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r transition-transform duration-500 group-focus-within/fact:scale-x-100 group-hover/fact:scale-x-100 motion-reduce:transition-none ${f.tone}`} />
              <div className="flex items-start justify-between">
                <span aria-hidden className={`flex size-11 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-[0_10px_24px_-8px_rgba(46,75,255,0.55)] sm:size-14 ${f.tone}`}>
                  <Glyph name={f.glyph} />
                </span>
                <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-pill transition-colors group-hover/fact:bg-line">
                  <Icon name="arrow-right-blue" size={14} className={`transition-transform group-hover/fact:translate-x-0.5 ${f.href.startsWith("#") ? "rotate-90 group-hover/fact:translate-x-0! group-hover/fact:translate-y-0.5" : ""}`} />
                </span>
              </div>
              {/* The link covers the whole card. */}
              <Link href={f.href} className="mt-4 flex flex-col gap-1 after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-3 focus-visible:after:outline-brand sm:mt-5 xl:flex-row xl:items-center xl:gap-3.5">
                <span className={`w-fit bg-linear-to-r bg-clip-text font-display text-[48px] leading-none font-bold text-transparent sm:text-[60px] ${f.tone}`}>{f.value}</span>
                <span className="font-heading text-[17px] leading-[1.25] font-bold text-ink sm:text-xl">{f.label}</span>
              </Link>
              <p className="mt-2 text-[13px] leading-[1.45] text-muted sm:text-[15px]">{f.note}</p>
            </li>
          ))}
        </ul>
      </div>

      <section aria-labelledby="intro-title" className="bg-white py-8 lg:py-12">
        <div className="container-site grid items-center gap-8 lg:grid-cols-2 xl:gap-16">
          <div>
            <SplitHeading id="intro-title" first={intro.title[0]} second={intro.title[1]} />
            <p className="mt-5 border-l-[3px] border-brand pl-5 text-lg leading-[1.6] font-semibold text-ink">{lead}</p>
            <div className="mt-5 flex flex-col gap-4 font-body text-[17px] leading-7 text-muted">
              {rest.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <figure className="reveal relative isolate overflow-hidden rounded-[32px] bg-navy p-7 sm:p-10">
            <span aria-hidden className="absolute -right-20 -bottom-28 -z-10 size-80 rounded-full bg-brand/45 blur-[80px]" />
            <span aria-hidden className="absolute -top-24 -left-20 -z-10 size-64 rounded-full bg-violet/35 blur-[80px]" />
            <span aria-hidden className="text-soft-gradient block h-12 font-accent text-[96px] leading-none italic">“</span>
            <blockquote className="mt-4 font-heading text-lg leading-[1.6] font-semibold text-white sm:text-[22px]">{quote.text}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 text-[15px] leading-[normal] font-semibold text-cyan">
              <span aria-hidden className="h-0.5 w-[26px] bg-cyan" />
              {quote.by}
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-label="Mission and vision" className="bg-surface py-8 lg:py-12">
        <div className="container-site grid gap-5 lg:grid-cols-12">
          <div className={`relative isolate overflow-hidden rounded-[28px] border-[1.5px] border-line bg-white p-7 shadow-[0_14px_36px_rgba(11,21,48,0.06)] sm:p-9 lg:col-span-7 ${hoverLiftLight}`}>
            <Glyph name="target" size={260} className="absolute -top-16 -right-16 -z-10 text-brand/6" />
            <span className={`${tile} bg-brand-gradient text-white shadow-[0_10px_24px_-6px_rgba(46,75,255,0.5)]`}>
              <Glyph name="target" />
            </span>
            <h2 className="mt-5 font-heading text-xl leading-[1.25] font-bold text-ink md:text-[28px]">{mission.title}</h2>
            <p className="mt-3 text-[17px] leading-7 font-semibold text-ink">{mission.lead}</p>
            <p className="mt-3 font-body text-base leading-[26px] text-muted">{mission.body}</p>
          </div>
          <div className="bg-brand-gradient relative isolate flex flex-col overflow-hidden rounded-[28px] p-7 sm:p-9 lg:col-span-5">
            <Glyph name="eye" size={300} className="absolute -right-16 -bottom-20 -z-10 text-white/10" />
            <span className={`${tile} bg-white/15 text-white`}>
              <Glyph name="eye" />
            </span>
            <h2 className="mt-5 font-heading text-xl leading-[1.25] font-bold text-white md:text-[28px]">{vision.title}</h2>
            <p className="mt-3 text-[17px] leading-[1.6] font-semibold text-white sm:text-xl sm:font-bold">{vision.lead}</p>
          </div>
        </div>
      </section>

      <WhatWeDo />

      <section id="mou" aria-labelledby="mou-title" className="bg-surface py-8 lg:py-12">
        <div className="container-site grid gap-8 lg:grid-cols-2 xl:gap-16">
          <div>
            <SplitHeading id="mou-title" first="Our MoU with" second="BEL and Persistent" />
            <p className="mt-5 font-body text-[17px] leading-7 text-muted">{partnership.body}</p>
            <p className="mt-4 font-body text-[17px] leading-7 text-muted">{partnership.reach.body}</p>
            <ul aria-label="Areas of the MoU" className="mt-5 flex flex-wrap gap-2.5">
              {partnership.domains.map((d) => (
                <li key={d} className="rounded-full border border-brand/20 bg-white px-4 py-2 text-sm leading-[normal] font-semibold text-brand">
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal flex flex-col gap-5">
            <MouLogos />
            <div className="flex-1 rounded-[28px] border-[1.5px] border-line bg-white p-6 sm:p-8">
              <h3 className="font-heading text-xl leading-[1.3] font-bold text-ink">{partnership.signing.title}</h3>
              <ul className="mt-4 flex flex-col divide-y divide-line">
                {partnership.signing.people.map((p) => (
                  <li key={p.name} className="py-3.5">
                    <p className="text-[17px] leading-[1.4] font-semibold text-ink">{p.name}</p>
                    <p className="mt-0.5 text-[15px] leading-[1.5] text-muted">
                      {p.role}, {p.org}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[15px] leading-[1.6] text-muted">{partnership.signing.witnesses}</p>
            </div>
          </div>
        </div>
      </section>

      <Projects />
      <Customers />

      <section aria-labelledby="values-title" className="relative isolate overflow-hidden bg-navy py-8 lg:py-12">
        <Image src="/assets/sections/about-backdrop.svg" alt="" fill unoptimized className="-z-10 object-cover" />
        <div className="container-site">
          <SplitHeading id="values-title" first={values.title[0]} second={values.title[1]} tone="dark" />
          <ul className="reveal mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8 xl:grid-cols-4">
            {values.list.map((v, i) => (
              <li key={v.title} className={`group/value relative isolate overflow-hidden rounded-3xl border-[1.5px] border-navy-line bg-navy-deep p-6 ${hoverLiftDark}`}>
                <span aria-hidden className="absolute -top-20 -right-20 -z-10 size-48 rounded-full bg-brand/25 blur-2xl transition-[scale] duration-500 group-hover/value:scale-150" />
                <div className="flex items-start justify-between">
                  <span className={`${tile} bg-cyan/12 text-cyan`}>
                    <Glyph name={v.glyph as GlyphName} />
                  </span>
                  <span aria-hidden className="font-display text-[44px] leading-none font-bold text-white/15">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-heading text-xl leading-[1.3] font-bold text-white">{v.title}</h3>
                <p className="mt-2 font-body text-base leading-[26px] text-on-dark">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Board action={{ label: "Meet the team", href: routes.team }} />
      <OfficeLink />
      <FooterSpacer />
    </>
  );
}

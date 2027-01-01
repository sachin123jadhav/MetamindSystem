import Link from "next/link";
import { MouLogos, Projects, WhatWeDo } from "@/components/about-sections";
import { Board } from "@/components/board";
import { Customers } from "@/components/customers";
import { Glyph, type GlyphName } from "@/components/glyph";
import { OfficeLink } from "@/components/office-link";
import { PageHero } from "@/components/page-hero";
import { Card, CardTitle, FooterSpacer, Icon, IconTile, PhotoFrame, Section, SplitHeading, Tag } from "@/components/ui";
import { aboutPage, pageMetadata } from "@/content/pages";
import { industries, partnership, productLinks, routes, services } from "@/content/site";

export const metadata = pageMetadata(aboutPage);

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
      <PhotoFrame src={photo.src} alt={photo.alt} sizes="(min-width: 1024px) 460px, 100vw" preload />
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
            <Card key={f.label} as="li" lift className="group/fact relative isolate overflow-hidden p-4 sm:p-6">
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
              <Link href={f.href} className="mt-4 flex flex-col gap-1 after:absolute after:inset-0 after:rounded-[26px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-3 focus-visible:after:outline-brand sm:mt-5 xl:flex-row xl:items-center xl:gap-3.5">
                <span className={`w-fit bg-linear-to-r bg-clip-text font-display text-[48px] leading-none font-bold text-transparent sm:text-[60px] ${f.tone}`}>{f.value}</span>
                <span className="font-heading text-[17px] leading-[1.25] font-bold text-ink sm:text-xl">{f.label}</span>
              </Link>
              <p className="mt-2 text-[13px] leading-[1.45] text-muted sm:text-[15px]">{f.note}</p>
            </Card>
          ))}
        </ul>
      </div>

      <Section aria-labelledby="intro-title" tone="white">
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
      </Section>

      <Section aria-label="Mission and vision" tone="surface">
        <div className="container-site grid gap-5 lg:grid-cols-12">
          <Card lift className="relative isolate overflow-hidden p-7 sm:p-9 lg:col-span-7">
            <Glyph name="target" size={260} className="absolute -top-16 -right-16 -z-10 text-brand/6" />
            <IconTile>
              <Glyph name="target" />
            </IconTile>
            <CardTitle as="h2" size="xl" className="mt-5">{mission.title}</CardTitle>
            <p className="mt-3 text-[17px] leading-7 font-semibold text-ink">{mission.lead}</p>
            <p className="mt-3 font-body text-base leading-[26px] text-muted">{mission.body}</p>
          </Card>
          <div className="bg-brand-gradient relative isolate flex flex-col overflow-hidden rounded-[28px] p-7 sm:p-9 lg:col-span-5">
            <Glyph name="eye" size={300} className="absolute -right-16 -bottom-20 -z-10 text-white/10" />
            <IconTile tone="glass">
              <Glyph name="eye" />
            </IconTile>
            <CardTitle as="h2" size="xl" tone="dark" className="mt-5">{vision.title}</CardTitle>
            <p className="mt-3 text-[17px] leading-[1.6] font-semibold text-white sm:text-xl sm:font-bold">{vision.lead}</p>
          </div>
        </div>
      </Section>

      <WhatWeDo />

      <Section id="mou" aria-labelledby="mou-title" tone="surface">
        <div className="container-site grid gap-8 lg:grid-cols-2 xl:gap-16">
          <div>
            <SplitHeading id="mou-title" first="Our MoU with" second="BEL and Persistent" />
            <p className="mt-5 font-body text-[17px] leading-7 text-muted">{partnership.body}</p>
            <p className="mt-4 font-body text-[17px] leading-7 text-muted">{partnership.reach.body}</p>
            <ul aria-label="Areas of the MoU" className="mt-5 flex flex-wrap gap-2.5">
              {partnership.domains.map((d) => (
                <Tag key={d}>
                  {d}
                </Tag>
              ))}
            </ul>
          </div>
          <div className="reveal flex flex-col gap-5">
            <MouLogos />
            <Card className="flex-1 p-6 sm:p-8">
              <CardTitle>{partnership.signing.title}</CardTitle>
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
            </Card>
          </div>
        </div>
      </Section>

      <Projects />
      <Customers />

      <Section aria-labelledby="values-title" tone="navy" backdrop>
        <div className="container-site">
          <SplitHeading id="values-title" first={values.title[0]} second={values.title[1]} tone="dark" />
          <ul className="reveal mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8 xl:grid-cols-4">
            {values.list.map((v, i) => (
              <Card key={v.title} as="li" tone="dark" lift className="group/value relative isolate overflow-hidden p-6">
                <span aria-hidden className="absolute -top-20 -right-20 -z-10 size-48 rounded-full bg-brand/25 blur-2xl transition-[scale] duration-500 group-hover/value:scale-150" />
                <div className="flex items-start justify-between">
                  <IconTile tone="cyan">
                    <Glyph name={v.glyph as GlyphName} />
                  </IconTile>
                  <span aria-hidden className="font-display text-[44px] leading-none font-bold text-white/15">0{i + 1}</span>
                </div>
                <CardTitle tone="dark" className="mt-5">{v.title}</CardTitle>
                <p className="mt-2 font-body text-base leading-[26px] text-on-dark">{v.body}</p>
              </Card>
            ))}
          </ul>
        </div>
      </Section>

      <Board action={{ label: "Meet the team", href: routes.team }} />
      <OfficeLink />
      <FooterSpacer />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { IndustryIcon, IndustrySteps } from "./industry-parts";
import { PageHero } from "./page-hero";
import { Card, CardTitle, FooterSpacer, Icon, PhotoFrame, Section, SplitHeading, hoverLiftLight } from "./ui";
import { industryPages } from "@/content/industries";
import { industries, products, routes, services, trackRecord } from "@/content/site";

type Slug = (typeof industries)[number]["slug"];

export function industryMetadata(slug: Slug): Metadata {
  const page = industryPages[slug];
  return { title: `AI for ${page.seoName ?? industries.find((i) => i.slug === slug)?.title} | Metamind Systems`, description: page.description };
}


/** One industry's page. Each has its own folder in src/app/industries, so an unknown address is a true 404. */
export function IndustryPage({ slug }: { slug: Slug }) {
  const industry = industries.find((i) => i.slug === slug)!;
  const page = industryPages[slug];
  const related = [
    ...services.filter((s) => page.services.some((h) => h === s.href)).map((s) => ({ name: s.label, href: s.href, kind: "Service" })),
    ...products.filter((p) => page.products.some((k) => k === p.key)).map((p) => ({ name: p.name, href: p.href, kind: "Product" })),
  ];
  const records = trackRecord.cards.filter((c) => page.record.some((k) => k === c.key));
  const four = page.useCases.length === 4;

  return (
    <>
      <PageHero
        section="Industries"
        sectionHref={routes.industries}
        name={industry.title}
        title={page.title}
        body={industry.body}
        actions={[
          { label: "Talk to Our Experts", href: routes.contactForm },
          { label: "All Industries", href: routes.industries },
        ]}
        visual={
          <div className="relative animate-rise [animation-delay:200ms]">
            <span aria-hidden className="absolute -inset-6 -z-10 rounded-full bg-brand/30 blur-3xl" />
            <PhotoFrame src={`/assets/industries/${industry.slug}.jpg`} alt={industry.alt} sizes="(min-width: 1024px) 460px, 100vw" preload className="aspect-[4/3]" />
            <span aria-hidden className="bg-brand-gradient absolute -bottom-5 left-6 flex size-[72px] items-center justify-center rounded-3xl shadow-[0_16px_36px_-8px_rgba(46,75,255,0.8)] sm:size-20">
              <IndustryIcon slug={industry.slug} size={64} />
            </span>
          </div>
        }
      />

      <Section aria-labelledby="use-title" tone="surface" className="relative isolate">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(34%_50%_at_8%_40%,rgba(70,211,255,0.14),transparent),radial-gradient(38%_50%_at_92%_60%,rgba(124,92,255,0.14),transparent)]" />
        <div className="container-site">
          <SplitHeading id="use-title" first="Where AI" second="can help" />
          <ul className={`reveal mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8 ${four ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
            {page.useCases.map((u, i) => (
              <Card key={u.title} as="li" lift className={`p-6 sm:p-7 ${!four && i === 2 ? "sm:max-lg:col-span-2" : ""}`}>
                <span aria-hidden className="text-brand-gradient block w-fit font-display text-[40px] leading-none font-bold">0{i + 1}</span>
                <CardTitle className="mt-4">{u.title}</CardTitle>
                <p className="mt-2 font-body text-base leading-[26px] text-muted">{u.body}</p>
              </Card>
            ))}
          </ul>
        </div>
      </Section>

      <IndustrySteps />

      {records.length > 0 && (
        <Section aria-labelledby="record-title" tone="white" space="top">
          <div className="container-site">
            <SplitHeading id="record-title" first="From our" second="track record" />
            <ul className={`reveal mt-6 grid gap-5 lg:mt-8 ${records.length > 1 ? "lg:grid-cols-2" : ""}`}>
              {records.map((r) => (
                <li key={r.key} className={`group/record relative isolate flex flex-col overflow-hidden rounded-[28px] border-[1.5px] border-line bg-surface p-6 sm:p-8 ${hoverLiftLight}`}>
                  <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-[linear-gradient(180deg,var(--color-cyan),var(--color-brand),var(--color-violet))]" />
                  <CardTitle size="lg">
                    {/* The link covers the whole card. */}
                    <Link href={r.href} className="after:absolute after:inset-0 after:rounded-[26px] focus-visible:outline-brand!">
                      {r.title}
                    </Link>
                  </CardTitle>
                  <p className="mt-3 max-w-[860px] font-body text-base leading-[26px] text-muted">{r.body}</p>
                  <span aria-hidden className="mt-auto flex items-center gap-2 pt-5 text-[15px] font-semibold text-brand">
                    Know More
                    <span className="transition-[translate] duration-300 group-hover/record:translate-x-1.5 motion-reduce:transition-none">→</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      <Section aria-labelledby="related-title" tone="white">
        <div className="container-site">
          <SplitHeading id="related-title" first={page.products.length ? "Services and products" : "Services"} second="that fit" />
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-6">
            {related.map((r, i) => (
              <Card key={r.href} as="li" lift className={`group/rel relative flex items-center justify-between gap-4 p-5 sm:p-6 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${related.length % 2 && i === related.length - 1 ? "sm:max-lg:col-span-2" : ""}`}>
                <div>
                  <span className="text-[13px] leading-[normal] font-semibold text-subtle">{r.kind}</span>
                  <h3 className="mt-1 font-heading text-lg leading-[1.3] font-bold text-ink">
                    <Link href={r.href} className="after:absolute after:inset-0 after:rounded-[26px] focus-visible:outline-brand!">
                      {r.name}
                    </Link>
                  </h3>
                </div>
                <Icon name="arrow-circle-44" size={44} className="transition-transform duration-300 group-hover/rel:translate-x-1 motion-reduce:transition-none" />
              </Card>
            ))}
          </ul>
        </div>
      </Section>

      <Section aria-labelledby="other-title" tone="surface">
        <div className="container-site">
          <SplitHeading id="other-title" first="Explore other" second="industries" />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-4">
            {industries
              .filter((i) => i.slug !== industry.slug)
              .map((i) => (
                <Card key={i.slug} as="li" lift className="relative flex items-center gap-3.5 p-3.5">
                  <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ink">
                    <IndustryIcon slug={i.slug} size={46} />
                  </span>
                  <Link href={routes.industry(i.slug)} className="font-heading text-[15px] leading-[1.35] font-semibold text-ink after:absolute after:inset-0 after:rounded-[26px] hover:text-brand focus-visible:outline-brand!">
                    {i.title}
                  </Link>
                </Card>
              ))}
          </ul>
        </div>
      </Section>
      <FooterSpacer />
    </>
  );
}

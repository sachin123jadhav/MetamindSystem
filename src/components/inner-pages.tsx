import Image from "next/image";
import type { ProductPageContent, ServicePageContent } from "@/content/pages";
import { legalPlaceholder } from "@/content/pages";
import { routes } from "@/content/site";
import { PageHero } from "./page-hero";
import { Card, CardTitle, FooterSpacer, Icon, Section, SplitHeading, Tag } from "./ui";

/** Light section with a two-part heading and a grid of single-statement cards. */
export function CardListSection({ id, heading, items, columns = 3 }: { id: string; heading: [string, string]; items: string[]; columns?: 2 | 3 }) {
  // Seven cards sit as 4 + 3 on desktop, so no card is left alone on the last row.
  const seven = items.length === 7;
  const grid = columns === 2 ? "" : seven ? "lg:grid-cols-12" : "lg:grid-cols-3";
  return (
    <Section aria-labelledby={id} tone="surface">
      <div className="container-site">
        <SplitHeading id={id} first={heading[0]} second={heading[1]} className="reveal" />
        <ul className={`reveal mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 ${grid}`}>
          {items.map((item, i) => (
            <Card
              key={item}
              as="li"
              lift
              className={`p-7 ${seven ? `${i < 4 ? "lg:col-span-3" : "lg:col-span-4"} ${i === 6 ? "sm:max-lg:col-span-2" : ""}` : ""}`}
            >
              <Icon name="check-blue" size={30} />
              <p className="mt-5 font-heading text-lg leading-[1.4] font-semibold text-ink">{item}</p>
            </Card>
          ))}
        </ul>
      </div>
    </Section>
  );
}

type Photo = { src: string; alt: string };

/** Heading and text beside a staggered row of three small photos. */
function PhotoIntro({ id, title, body, photos }: { id: string; title: [string, string]; body?: string; photos: Photo[] }) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] xl:gap-14">
      <div>
        <SplitHeading id={id} first={title[0]} second={title[1]} />
        {body && <p className="mt-5 font-body text-[17px] leading-7 text-muted">{body}</p>}
      </div>
      <ul className="reveal grid max-w-[560px] grid-cols-3 gap-3 sm:gap-4">
        {photos.map((p, i) => (
          <li key={p.src} className={`island-ring animate-none! relative isolate rounded-3xl p-[3px] ${i === 1 ? "translate-y-3" : "-translate-y-1"}`}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[21px] bg-ink">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 180px, 33vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServicePage({ page }: { page: ServicePageContent }) {
  return (
    <>
      <PageHero section="Services" sectionHref={routes.services} name={page.name} title={page.title} body={page.body} icon={page.icon} actions={[{ label: "Talk to Our Experts", href: routes.contactForm }]} />
      {page.solutions && (
        <Section aria-labelledby="solutions-title" tone="surface">
          <div className="container-site">
            <PhotoIntro id="solutions-title" title={page.solutions.title} photos={page.solutions.photos} />
            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10">
              {page.solutions.list.map((s, i) => (
                <Card key={s.title} as="li" lift className="flex gap-4 p-6 max-sm:flex-col sm:gap-5 sm:p-7">
                  <span aria-hidden className="bg-brand-gradient flex size-12 shrink-0 items-center justify-center rounded-2xl font-display text-xl leading-none font-bold text-white">0{i + 1}</span>
                  <div>
                    <CardTitle>{s.title}</CardTitle>
                    <ul className="mt-3 flex flex-col gap-3">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-3 font-body text-base leading-[26px] text-muted">
                          <Icon name="check-blue" size={20} className="mt-[3px] self-start" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              ))}
            </ul>
          </div>
        </Section>
      )}
      {page.approach && (
        <Section aria-labelledby="approach-title" tone="white">
          <div className="container-site">
            <PhotoIntro id="approach-title" title={page.approach.title} body={page.approach.body} photos={page.approach.photos} />
          </div>
        </Section>
      )}
      <CardListSection id="deliver-title" heading={["What we", "deliver"]} items={page.deliver} />
      <FooterSpacer />
    </>
  );
}

export function ProductPage({ page }: { page: ProductPageContent }) {
  const { primary, secondary } = page;
  const actions = secondary?.href ? [primary, { label: secondary.label, href: secondary.href }] : [primary];
  return (
    <>
      <PageHero section="Products" sectionHref={routes.products} name={page.name} title={page.title} tagline={page.tagline} body={page.body} icon={page.icon} actions={actions} />
      <CardListSection id="features-title" heading={page.featuresHeading} items={page.features} />
      {page.trust && (
        <div className="bg-surface pb-8 lg:pb-12">
          <div className="container-site">
            <div className="flex flex-col gap-5 rounded-[28px] bg-ink p-7 sm:flex-row sm:items-center sm:gap-7 sm:p-10">
              <Icon name="feature-secure" size={56} />
              <p className="font-heading text-lg leading-[1.5] font-semibold text-white sm:text-[22px]">{page.trust}</p>
            </div>
          </div>
        </div>
      )}
      {page.builtFor && (
        <Section aria-labelledby="built-for-title" tone="surface" space="bottom">
          <div className="container-site">
            <CardTitle id="built-for-title" as="h2" size="lg">
              Built for
            </CardTitle>
            <ul className="mt-5 flex flex-wrap gap-3">
              {page.builtFor.map((b) => (
                <Tag key={b}>
                  {b}
                </Tag>
              ))}
            </ul>
          </div>
        </Section>
      )}
      <FooterSpacer />
    </>
  );
}

/** Privacy Policy and Terms of Use until the legal text is supplied. */
export function LegalPage({ title }: { title: string }) {
  return (
    <>
      <PageHero name={title} title={title} />
      <div className="bg-surface py-8 lg:py-12">
        <div className="container-site">
          <p className="max-w-[720px] font-body text-lg leading-[29px] text-muted">{legalPlaceholder}</p>
        </div>
      </div>
      <FooterSpacer />
    </>
  );
}

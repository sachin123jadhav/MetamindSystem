import Image from "next/image";
import type { ProductPageContent, ServicePageContent } from "@/content/pages";
import { legalPlaceholder } from "@/content/pages";
import { routes } from "@/content/site";
import { PageHero } from "./page-hero";
import { FooterSpacer, Icon, SplitHeading, hoverLiftLight } from "./ui";

/** Light section with a two-part heading and a grid of single-statement cards. */
export function CardListSection({ id, heading, items, columns = 3 }: { id: string; heading: [string, string]; items: string[]; columns?: 2 | 3 }) {
  // Seven cards sit as 4 + 3 on desktop, so no card is left alone on the last row.
  const seven = items.length === 7;
  const grid = columns === 2 ? "" : seven ? "lg:grid-cols-12" : "lg:grid-cols-3";
  return (
    <section aria-labelledby={id} className="bg-surface py-8 lg:py-12">
      <div className="container-site">
        <SplitHeading id={id} first={heading[0]} second={heading[1]} className="reveal" />
        <ul className={`reveal mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 ${grid}`}>
          {items.map((item, i) => (
            <li
              key={item}
              className={`rounded-3xl border-[1.5px] border-line bg-white p-7 shadow-[0_14px_36px_rgba(11,21,48,0.06)] ${hoverLiftLight} ${seven ? `${i < 4 ? "lg:col-span-3" : "lg:col-span-4"} ${i === 6 ? "sm:max-lg:col-span-2" : ""}` : ""}`}
            >
              <Icon name="check-blue" size={30} />
              <p className="mt-5 font-heading text-lg leading-[1.4] font-semibold text-ink">{item}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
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
        <section aria-labelledby="solutions-title" className="bg-surface py-8 lg:py-12">
          <div className="container-site">
            <PhotoIntro id="solutions-title" title={page.solutions.title} photos={page.solutions.photos} />
            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10">
              {page.solutions.list.map((s, i) => (
                <li key={s.title} className={`flex gap-4 rounded-3xl border-[1.5px] border-line bg-white p-6 shadow-[0_14px_36px_rgba(11,21,48,0.06)] max-sm:flex-col sm:gap-5 sm:p-7 ${hoverLiftLight}`}>
                  <span aria-hidden className="bg-brand-gradient flex size-12 shrink-0 items-center justify-center rounded-2xl font-display text-xl leading-none font-bold text-white">0{i + 1}</span>
                  <div>
                    <h3 className="font-heading text-xl leading-[1.3] font-bold text-ink">{s.title}</h3>
                    <ul className="mt-3 flex flex-col gap-3">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-3 font-body text-base leading-[26px] text-muted">
                          <Icon name="check-blue" size={20} className="mt-[3px] self-start" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {page.approach && (
        <section aria-labelledby="approach-title" className="bg-white py-8 lg:py-12">
          <div className="container-site">
            <PhotoIntro id="approach-title" title={page.approach.title} body={page.approach.body} photos={page.approach.photos} />
          </div>
        </section>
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
        <section aria-labelledby="built-for-title" className="bg-surface pb-8 lg:pb-12">
          <div className="container-site">
            <h2 id="built-for-title" className="font-heading text-xl leading-[1.25] font-bold text-ink sm:text-2xl">
              Built for
            </h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {page.builtFor.map((b) => (
                <li key={b} className="rounded-full border border-brand/20 bg-white px-4 py-2.5 text-sm leading-[normal] font-semibold text-brand">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>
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

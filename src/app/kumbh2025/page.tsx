import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { FooterSpacer, Icon, SplitHeading, hoverLiftDark, hoverLiftLight } from "@/components/ui";
import { kumbhPage, pageMetadata } from "@/content/pages";
import { routes } from "@/content/site";

export const metadata = pageMetadata(kumbhPage);

const card = `rounded-[28px] border-[1.5px] border-line bg-white p-7 shadow-[0_14px_36px_rgba(11,21,48,0.06)] sm:p-8 ${hoverLiftLight}`;

export default function KumbhPage() {
  const { banner, cyber, objectives, sanitation, lostFound } = kumbhPage;
  return (
    <>
      <PageHero name={kumbhPage.name} title={kumbhPage.title} body={kumbhPage.body} actions={[{ label: "Talk to Our Experts", href: routes.contactForm }]} />

      {/* The photo straddles the dark hero and the light page. */}
      <div className="bg-[linear-gradient(180deg,var(--color-navy)_0,var(--color-navy)_90px,var(--color-surface)_90px)] lg:bg-[linear-gradient(180deg,var(--color-navy)_0,var(--color-navy)_160px,var(--color-surface)_160px)]">
        <div className="container-site">
          <div className="relative aspect-[4/3] animate-rise overflow-hidden rounded-[28px] shadow-[0_30px_70px_-24px_rgba(11,21,48,0.55)] [animation-delay:300ms] sm:aspect-[21/9] lg:rounded-[36px]">
            <Image src={banner.src} alt={banner.alt} fill preload sizes="(min-width: 1368px) 1320px, 100vw" className="object-cover object-[50%_20%]" />
          </div>
        </div>
      </div>

      <section aria-labelledby="solutions-title" className="bg-surface pt-8 lg:pt-12">
        <div className="container-site">
          <SplitHeading id="solutions-title" first={kumbhPage.intro[0]} second={kumbhPage.intro[1]} className="reveal" />
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
            <div className="reveal lg:col-span-7">
              <h3 className="font-heading text-[22px] leading-[1.25] font-bold text-ink md:text-[30px]">{cyber.title}</h3>
              {cyber.body.map((p) => (
                <p key={p} className="mt-5 font-body text-[17px] leading-7 text-muted">
                  {p}
                </p>
              ))}
            </div>
            <div className="reveal relative isolate overflow-hidden rounded-[28px] bg-ink p-7 sm:p-9 lg:col-span-5">
              <span aria-hidden className="absolute -right-20 -bottom-24 -z-10 size-72 rounded-full bg-brand/45 blur-[70px]" />
              <h4 className="font-heading text-xl leading-[1.35] font-bold text-white">{cyber.strategiesTitle}</h4>
              <ul className="mt-6 flex flex-col gap-5">
                {cyber.strategies.map((s) => (
                  <li key={s} className="flex items-start gap-3.5 text-base leading-[1.5] text-on-dark-soft">
                    <Icon name="check-cyan" size={24} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="objectives-title" className="bg-surface py-8 lg:py-12">
        <div className="container-site">
          <h2 id="objectives-title" className="reveal font-heading text-[26px] leading-[1.1] font-bold text-ink md:text-[36px] xl:text-[42px]">
            Objectives
          </h2>
          <ol className="reveal mt-8 grid gap-5 md:grid-cols-2 lg:mt-10">
            {objectives.map((o, i) => (
              <li key={o.title} className={card}>
                <div className="flex items-center gap-4">
                  <span aria-hidden className="bg-brand-gradient flex size-12 shrink-0 items-center justify-center rounded-2xl font-display text-2xl leading-none font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="font-heading text-xl leading-[1.3] font-bold text-ink">{o.title}</h3>
                </div>
                <ul className="mt-6 flex flex-col gap-3.5">
                  {o.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 font-body text-base leading-[26px] text-muted">
                      <Icon name="check-blue" size={22} className="mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="sanitation-title" className="relative isolate overflow-hidden bg-navy py-8 lg:py-12">
        <div aria-hidden className="absolute -top-40 -right-40 -z-10 size-[620px] rounded-full bg-brand/30 blur-[140px]" />
        <div className="container-site">
          <SplitHeading id="sanitation-title" first={sanitation.title[0]} second={sanitation.title[1]} tone="dark" className="reveal" />
          <p className="reveal mt-5 max-w-[760px] font-body text-[17px] leading-7 text-on-dark-soft">{sanitation.body}</p>
          <ul className="reveal mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sanitation.points.map((p) => (
              <li key={p} className={`rounded-3xl border-[1.5px] border-navy-line bg-navy-deep p-7 ${hoverLiftDark}`}>
                <Icon name="check-cyan" size={28} />
                <p className="mt-4 font-heading text-[17px] leading-[1.45] font-semibold text-white">{p}</p>
              </li>
            ))}
          </ul>
          <p className="reveal mt-10 max-w-[760px] border-l-[3px] border-cyan pl-5 font-body text-lg leading-[1.6] text-white">{sanitation.close}</p>
        </div>
      </section>

      <section aria-labelledby="lost-found-title" className="bg-surface py-8 lg:py-12">
        <div className="container-site grid items-center gap-12 xl:grid-cols-2 xl:gap-16">
          <div className="reveal relative aspect-video overflow-hidden rounded-[28px] shadow-[0_30px_70px_-24px_rgba(11,21,48,0.45)]">
            <Image src={lostFound.photo.src} alt={lostFound.photo.alt} fill sizes="(min-width: 1280px) 628px, 100vw" className="object-cover" />
          </div>
          <div className="reveal">
            <SplitHeading id="lost-found-title" first={lostFound.title[0]} second={lostFound.title[1]} />
            <p className="mt-5 font-body text-[17px] leading-7 text-muted">{lostFound.body}</p>
            <ul className="mt-7 flex flex-col gap-3">
              {lostFound.points.map((p) => (
                <li key={p} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-[15px] leading-[1.45] font-semibold text-ink">
                  <Icon name="check-blue" size={24} />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-7 border-l-[3px] border-brand pl-5 font-body text-[17px] leading-7 text-ink">{lostFound.close}</p>
          </div>
        </div>
      </section>
      <FooterSpacer />
    </>
  );
}

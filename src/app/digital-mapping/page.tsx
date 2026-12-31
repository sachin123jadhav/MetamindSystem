import Image from "next/image";
import Link from "next/link";
import { Glyph, type GlyphName } from "@/components/glyph";
import { PageHero } from "@/components/page-hero";
import { FooterSpacer, Icon, SplitHeading, hoverLiftLight } from "@/components/ui";
import { landRecordsPage, pageMetadata } from "@/content/pages";
import { routes } from "@/content/site";

export const metadata = pageMetadata(landRecordsPage);

const card = `rounded-[28px] border-[1.5px] border-line bg-white shadow-[0_14px_36px_rgba(11,21,48,0.06)] ${hoverLiftLight}`;

const related = [
  { kind: "Service", name: "e-Governance", href: "/services/e-governance" },
  { kind: "Industry", name: "Government", href: routes.industry("government") },
  { kind: "Project", name: "Kumbh 2025", href: routes.kumbh },
];

function HeroPhoto() {
  const { photo } = landRecordsPage;
  return (
    <div className="relative max-w-[506px] animate-rise [animation-delay:200ms]">
      <span aria-hidden className="absolute -inset-6 -z-10 rounded-full bg-brand/30 blur-3xl" />
      <div className="island-ring animate-none! relative isolate rounded-[32px] p-[3px]">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[29px] bg-ink">
          <Image src={photo.src} alt={photo.alt} fill preload sizes="(min-width: 1024px) 460px, (min-width: 540px) 500px, 100vw" className="object-cover" />
        </div>
      </div>
    </div>
  );
}

/** Decorative: land parcels on a map, one of them picked out. */
function ParcelPlan() {
  return (
    <svg aria-hidden viewBox="0 0 480 340" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-auto w-full text-cyan/45">
      <path d="M0 78 130 52 262 84 480 40M0 190l118-22 160 26 202-38M0 300l140-26 150 22 190-30M130 52l-12 116 22 106 8 66M262 84l16 110 12 102 6 44M380 60l10 114 14 104 4 62M60 0l10 64M200 0l-4 68M330 0l-6 72" />
      <path d="m262 84 118-24 10 114-112 20Z" className="fill-brand/45 stroke-cyan" strokeWidth="2.5" />
      <path d="m118 168 160 26 12 102-150-22Z" className="fill-violet/20" />
      <circle cx="326" cy="128" r="22" className="fill-cyan/20 stroke-none" />
      <circle cx="326" cy="128" r="8" className="fill-cyan stroke-white" strokeWidth="3" />
    </svg>
  );
}

export default function LandRecordsPage() {
  const { goals, gis } = landRecordsPage;
  return (
    <>
      <PageHero name={landRecordsPage.name} title={landRecordsPage.title} body={landRecordsPage.body} visual={<HeroPhoto />} actions={[{ label: "Talk to Our Experts", href: routes.contactForm }]} />

      <section aria-labelledby="goals-title" className="bg-surface py-8 lg:py-12">
        <div className="container-site">
          <SplitHeading id="goals-title" first={goals.title[0]} second={goals.title[1]} />
          <p className="mt-5 max-w-[720px] font-body text-[17px] leading-7 text-muted">{goals.body}</p>
          <ul className="reveal mt-8 grid gap-5 md:grid-cols-3">
            {goals.list.map((g) => (
              <li key={g.title} className={`p-6 sm:p-7 ${card}`}>
                <span className="bg-brand-gradient flex size-14 items-center justify-center rounded-2xl text-white shadow-[0_10px_24px_-6px_rgba(46,75,255,0.5)]">
                  <Glyph name={g.glyph as GlyphName} />
                </span>
                <h3 className="mt-5 font-heading text-xl leading-[1.3] font-bold text-ink">{g.title}</h3>
                <p className="mt-2 font-body text-base leading-[26px] text-muted">{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="gis-title" className="relative isolate overflow-hidden bg-navy py-8 lg:py-12">
        <div aria-hidden className="absolute -top-40 -right-40 -z-10 size-[620px] rounded-full bg-brand/30 blur-[140px]" />
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SplitHeading id="gis-title" first={gis.title[0]} second={gis.title[1]} tone="dark" />
            <p className="mt-5 font-body text-[17px] leading-7 text-on-dark-soft">{gis.body}</p>
            <ul className="mt-6 flex flex-col gap-3.5">
              {gis.points.map((p) => (
                <li key={p} className="flex items-start gap-3.5 text-base leading-[1.5] font-semibold text-white">
                  <Icon name="check-cyan" size={24} />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-7 border-l-[3px] border-cyan pl-5 font-body text-[17px] leading-7 text-white">{gis.close}</p>
          </div>
          <div className="reveal rounded-[28px] border-[1.5px] border-navy-line bg-navy-deep p-5 sm:p-8">
            <ParcelPlan />
          </div>
        </div>
      </section>

      <section aria-labelledby="related-title" className="bg-white py-8 lg:py-12">
        <div className="container-site">
          <SplitHeading id="related-title" first="Explore" second="related work" />
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.href} className={`group/rel relative flex items-center justify-between gap-4 p-5 sm:p-6 ${card}`}>
                <div>
                  <span className="text-[13px] leading-[normal] font-semibold text-subtle">{r.kind}</span>
                  <h3 className="mt-1 font-heading text-lg leading-[1.3] font-bold text-ink">
                    <Link href={r.href} className="after:absolute after:inset-0 after:rounded-[26px] focus-visible:outline-brand!">
                      {r.name}
                    </Link>
                  </h3>
                </div>
                <Icon name="arrow-circle-44" size={44} className="transition-transform duration-300 group-hover/rel:translate-x-1 motion-reduce:transition-none" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FooterSpacer />
    </>
  );
}

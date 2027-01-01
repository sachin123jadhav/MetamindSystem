import Image from "next/image";
import Link from "next/link";
import { Board } from "@/components/board";
import { Glyph, type GlyphName } from "@/components/glyph";
import { PageHero } from "@/components/page-hero";
import { TeamOrbit } from "@/components/team-orbit";
import { ArrowPill, FooterSpacer, SplitHeading, hoverLiftDark, hoverLiftLight } from "@/components/ui";
import { careersPage, pageMetadata, teamPage } from "@/content/pages";
import { initials } from "@/lib/initials";

export const metadata = pageMetadata(teamPage);

/** Splits off the first sentence. */
const lead = (text: string) => {
  const end = text.indexOf(". ");
  return end < 0 ? [text, ""] : [text.slice(0, end + 1), text.slice(end + 2)];
};

const lightCard = `rounded-[28px] border-[1.5px] border-line bg-white p-6 shadow-[0_14px_36px_rgba(11,21,48,0.06)] sm:p-8 ${hoverLiftLight}`;

export default function TeamPage() {
  const { strength, members, expertise, cultureTitle, culture, join } = teamPage;
  return (
    <>
      <PageHero name="Team" title={teamPage.title} body={teamPage.body} visual={<TeamOrbit />} />

      <section aria-labelledby="strength-title" className="bg-surface py-8 lg:py-12">
        <div className="container-site grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] xl:gap-16">
          <div>
            <SplitHeading id="strength-title" first={strength.title[0]} second={strength.title[1]} />
            <p className="mt-5 max-w-[680px] font-body text-[17px] leading-7 text-muted">{strength.body}</p>
          </div>
          <ul className="reveal flex justify-center gap-4">
            {strength.images.map((img, i) => (
              <li key={img.src} className={`island-ring animate-none! relative isolate rounded-3xl p-[3px] shadow-[0_18px_40px_-16px_rgba(11,21,48,0.45)] ${i ? "mt-6" : "mb-6"}`}>
                <Image src={img.src} alt={img.alt} width={281} height={315} sizes="230px" className="h-auto w-[230px] rounded-[21px]" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Board />

      <section aria-labelledby="members-title" className="bg-surface py-8 lg:py-12">
        <div className="container-site">
          <SplitHeading id="members-title" first={members.title[0]} second={members.title[1]} />
          <ul className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-2">
            {members.list.map((p) => (
              <li key={p.name} className={`relative isolate flex flex-col overflow-hidden rounded-[28px] border-[1.5px] border-line bg-white shadow-[0_14px_36px_rgba(11,21,48,0.06)] ${hoverLiftLight}`}>
                <div className="flex flex-wrap items-center gap-4 bg-navy bg-[radial-gradient(60%_140%_at_100%_0%,rgba(124,92,255,0.55),transparent),radial-gradient(50%_140%_at_0%_100%,rgba(46,75,255,0.5),transparent)] p-6 sm:gap-x-5 sm:px-8">
                  <span aria-hidden className="bg-brand-gradient flex size-16 shrink-0 items-center justify-center rounded-2xl font-heading text-xl font-bold text-white shadow-[0_10px_24px_-6px_rgba(46,75,255,0.5)] sm:size-[72px]">
                    {initials(p.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-xl leading-[1.25] font-bold text-white sm:text-2xl">{p.name}</h3>
                    <p className="mt-1 text-[15px] leading-[1.4] font-semibold text-cyan">{p.role}</p>
                  </div>
                  <p className="flex items-center gap-2.5 max-sm:w-full sm:flex-col sm:items-end sm:gap-1">
                    <span className="font-display text-[40px] text-white leading-none font-bold sm:text-[52px]">{p.experience}</span>
                    <span className="text-[13px] leading-[normal] font-semibold text-on-dark-soft">years’ experience</span>
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8 sm:pt-6">
                  <p className="mb-5 font-body text-base leading-[26px] text-muted">{p.bio}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 border-t border-line pt-5">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full bg-pill px-3 py-1.5 text-[13px] leading-[normal] font-semibold text-ink">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="expertise-title" className="relative isolate overflow-hidden bg-navy py-8 lg:py-12">
        <Image src="/assets/sections/about-backdrop.svg" alt="" fill unoptimized className="-z-10 object-cover" />
        <div className="container-site">
          <SplitHeading id="expertise-title" first={expertise.title[0]} second={expertise.title[1]} tone="dark" accent="rajdhani" />
          <p className="mt-4 max-w-[680px] font-body text-[17px] leading-7 text-on-dark">{expertise.body}</p>
          <ul className="reveal mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8 xl:grid-cols-4">
            {expertise.list.map((e) => (
              <li key={e.title} className={`flex flex-col rounded-3xl border-[1.5px] border-navy-line bg-navy-deep p-6 ${hoverLiftDark}`}>
                <span className="flex size-14 items-center justify-center rounded-2xl bg-cyan/12 text-cyan">
                  <Glyph name={e.glyph as GlyphName} />
                </span>
                <h3 className="mt-5 font-heading text-xl leading-[1.3] font-bold text-white">{e.title}</h3>
                <p className="mt-2.5 font-body text-base leading-[26px] text-on-dark">{e.body}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                  {e.tags.map((t) => (
                    <li key={t} className="rounded-full border border-cyan/25 bg-cyan/8 px-3 py-1.5 text-[13px] leading-[normal] font-semibold text-cyan">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="culture-title" className="bg-surface pt-8 lg:pt-12">
        <div className="container-site">
          <SplitHeading id="culture-title" first={cultureTitle[0]} second={cultureTitle[1]} />
          <ul className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-3">
            {culture.map((c) => (
              <li key={c.title} className={lightCard}>
                <span className="bg-brand-gradient flex size-14 items-center justify-center rounded-2xl text-white shadow-[0_10px_24px_-6px_rgba(46,75,255,0.5)]">
                  <Glyph name={c.glyph as GlyphName} />
                </span>
                <h3 className="mt-5 font-heading text-xl leading-[1.3] font-bold text-ink">{c.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.5] font-semibold text-ink">{lead(c.body)[0]}</p>
                {lead(c.body)[1] && <p className="mt-3 font-body text-base leading-[26px] text-muted">{lead(c.body)[1]}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="join-title" className="bg-surface py-5 lg:pb-12">
        <div className="container-site">
          <div className="relative isolate grid items-center gap-7 overflow-hidden rounded-[32px] bg-navy p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(40%_90%_at_100%_100%,rgba(46,75,255,0.55),transparent),radial-gradient(36%_80%_at_0%_0%,rgba(124,92,255,0.4),transparent)]" />
            <div>
              <h2 id="join-title" className="font-heading text-2xl leading-[1.25] font-bold text-white sm:text-[28px]">{join.title}</h2>
              <p className="mt-3 font-body text-base leading-[26px] text-on-dark-soft">{join.body}</p>
              <p className="mt-3 font-body text-base leading-[26px] text-on-dark-soft">
                Please check the{" "}
                <Link href={join.careers.href} className="font-semibold text-cyan underline underline-offset-4">
                  Careers
                </Link>{" "}
                page for latest opportunities.
              </p>
              <h3 className="mt-5 text-[15px] leading-[normal] font-semibold text-white">{join.roles}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {careersPage.roles.map((r) => (
                  <li key={r} className="rounded-full border border-white/16 bg-white/8 px-3.5 py-2 text-[13px] leading-[normal] font-semibold text-white">
                    {r}
                  </li>
                ))}
              </ul>
              <p className="text-soft-gradient mt-5 w-fit pb-1 font-accent text-2xl leading-[1.3] font-medium italic sm:text-[28px]">{join.closing}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:flex-col lg:items-stretch">
              <ArrowPill variant="light" href={join.careers.href} className="justify-between text-[15px]">
                {join.careers.label}
              </ArrowPill>
              <Link href={join.contact.href} className="inline-flex h-14 items-center justify-center rounded-full border border-white/30 bg-white/6 px-[26px] text-[15px] leading-[normal] font-semibold text-white transition-colors hover:bg-white/12">
                {join.contact.label}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <FooterSpacer />
    </>
  );
}

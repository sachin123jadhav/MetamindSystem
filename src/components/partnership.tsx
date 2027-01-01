import Image from "next/image";
import { partnership, routes } from "@/content/site";
import { ArrowPill, PhotoFrame, Card, CardTitle, Icon, SectionChip, SplitHeading, Tag } from "./ui";

/** "Empowering Innovation Through AI and Analytics": the BEL, Persistent and Metamind Systems MoU. */
export function Partnership() {
  const { photo, logos, reach, signing } = partnership;
  return (
    <section id="partnership" aria-labelledby="partnership-title" className="relative isolate overflow-hidden py-8 lg:py-12">
      <div aria-hidden className="absolute top-48 -right-40 -z-10 size-[620px] rounded-full bg-violet/14 blur-[120px]" />
      <div aria-hidden className="absolute top-[320px] -left-60 -z-10 size-[520px] rounded-full bg-cyan/14 blur-[120px]" />

      <div className="container-site">
        {/* Two columns: title and text, then the photo. */}
        <div className="grid items-center gap-10 lg:grid-cols-2 xl:gap-16">
          <div className="reveal">
            <SectionChip>{partnership.chip}</SectionChip>
            <SplitHeading id="partnership-title" first={partnership.title[0]} second={partnership.title[1]} className="mt-4" />
            <p className="mt-5 max-w-[680px] font-body text-[17px] leading-7 text-muted">{partnership.body}</p>
            <ul className="mt-7 grid max-w-[560px] gap-3 sm:grid-cols-2">
              {partnership.domains.map((d) => (
                <li key={d} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-3.5 py-3 text-[15px] leading-[normal] font-semibold text-ink">
                  <Icon name="check-blue" size={24} />
                  {d}
                </li>
              ))}
            </ul>
            <ArrowPill href={routes.about} className="mt-8 text-[15px]">
              {partnership.cta}
            </ArrowPill>
          </div>

          <div className="reveal">
            <figure className="relative">
              <PhotoFrame src={photo.src} alt={photo.alt} sizes="(min-width: 1024px) 640px, 100vw" />
              <figcaption className="absolute top-[19px] left-[19px] z-10 flex items-center gap-2 rounded-full border border-white/25 bg-navy/75 px-3.5 py-2 text-[13px] leading-[normal] font-semibold text-white backdrop-blur-md">
                <span aria-hidden className="size-2 rounded-full bg-cyan shadow-[0_0_8px_#46d3ff]" />
                {photo.caption}
              </figcaption>
            </figure>
            {/* Overlaps the table edge at the foot of the photo, never the people. */}
            <ul className="relative z-10 mx-3 -mt-5 grid grid-cols-3 items-center rounded-3xl border border-line bg-white py-4 shadow-[0_24px_48px_-20px_rgba(11,21,48,0.35)] sm:mx-8 sm:-mt-8 sm:py-6">
              {logos.map((l) => (
                <li key={l.src} className="flex justify-center border-line px-2 not-first:border-l sm:px-6">
                  <Image src={l.src} alt={l.alt} width={l.width} height={l.height} sizes="200px" className="h-auto w-full max-w-[170px]" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="reveal mt-8 grid gap-5 lg:mt-10 lg:grid-cols-12">
          <div className="relative isolate flex flex-col overflow-hidden rounded-[28px] bg-navy p-7 sm:p-8 lg:col-span-4">
            <span aria-hidden className="absolute -right-16 -bottom-24 -z-10 size-72 rounded-full bg-brand/50 blur-[70px]" />
            <CardTitle tone="dark">{reach.title}</CardTitle>
            <p className="mt-3 font-body text-base leading-[26px] text-on-dark-soft">{reach.body}</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-6">
              {reach.regions.map((r) => (
                <Tag key={r} tone="glass">
                  {r}
                </Tag>
              ))}
            </ul>
          </div>

          <Card lift className="p-7 sm:p-8 lg:col-span-8">
            <CardTitle>{signing.title}</CardTitle>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {signing.people.map((p) => (
                <li key={p.name} className="relative pl-4">
                  <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] rounded-full bg-[linear-gradient(180deg,#2e4bff,#7c5cff)]" />
                  <p className="font-heading text-[17px] leading-[1.35] font-semibold text-ink">{p.name}</p>
                  <p className="mt-1.5 text-sm leading-[1.45] text-muted">{p.role}</p>
                  <p className="text-sm leading-[1.45] font-semibold text-brand">{p.org}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-5 font-body text-[15px] leading-6 text-muted">{signing.witnesses}</p>
          </Card>
        </div>
      </div>
    </section>
  );
}

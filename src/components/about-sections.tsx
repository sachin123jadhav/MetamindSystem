import Image from "next/image";
import Link from "next/link";
import { partnership, products, routes, services, trackRecord } from "@/content/site";
import { kumbhPage, landRecordsPage } from "@/content/pages";
import { Icon, SplitHeading, hoverLiftDark, hoverLiftLight } from "./ui";

/** Services and products in one view, each linked to its page. */
export function WhatWeDo() {
  return (
    <section aria-labelledby="what-title" className="bg-white py-8 lg:py-12">
      <div className="container-site">
        <SplitHeading id="what-title" first="What we do," second="services and products" />
        <div className="reveal mt-6 grid gap-5 lg:mt-8 lg:grid-cols-12">
          <div className="rounded-[28px] border-[1.5px] border-line bg-surface p-5 sm:p-8 lg:col-span-7">
            <PanelTitle title="Services" href={routes.services} all="All Services" />
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {services.map((s, i) => (
                <li key={s.label} className="sm:last:col-span-2">
                  <Link href={s.href} className={`group/service flex h-full min-h-16 items-center gap-4 rounded-2xl border-[1.5px] border-line bg-white px-4 py-3 focus-visible:outline-brand! ${hoverLiftLight}`}>
                    <span aria-hidden className="text-brand-gradient w-7 shrink-0 font-display text-2xl leading-none font-bold">0{i + 1}</span>
                    <span className="min-w-0 flex-1 text-[15px] leading-[1.35] font-semibold text-ink sm:text-base">{s.label}</span>
                    <Icon name="arrow-right-blue" size={14} className="transition-transform group-hover/service:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative isolate overflow-hidden rounded-[28px] bg-navy p-5 sm:p-8 lg:col-span-5">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_100%_0%,rgba(124,92,255,0.45),transparent),radial-gradient(60%_60%_at_0%_100%,rgba(46,75,255,0.45),transparent)]" />
            <PanelTitle title="Products" href={routes.products} all="All Products" dark />
            <ul className="mt-5 grid gap-3">
              {products.map((p) => (
                <li key={p.key}>
                  <Link href={p.href} className={`flex items-center gap-4 rounded-2xl border border-white/12 bg-white/6 px-4 py-3 ${hoverLiftDark}`}>
                    <Icon name={p.icon} size={44} />
                    <span className="min-w-0">
                      <span className="block font-heading text-[17px] leading-[1.3] font-bold text-white">{p.name}</span>
                      <span className="mt-0.5 block text-sm leading-[1.4] text-on-dark-soft">{p.tag}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function PanelTitle({ title, href, all, dark = false }: { title: string; href: string; all: string; dark?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h3 className={`font-heading text-xl leading-[1.3] font-bold sm:text-2xl ${dark ? "text-white" : "text-ink"}`}>{title}</h3>
      <Link href={href} className={`text-[15px] font-semibold underline-offset-4 hover:underline ${dark ? "text-cyan" : "text-brand focus-visible:outline-brand!"}`}>
        {all}
      </Link>
    </div>
  );
}

/** The three parties to the MoU, on white because the logos are drawn for it. */
export function MouLogos() {
  return (
    <ul aria-label="Parties to the MoU" className="grid grid-cols-3 items-center gap-3 rounded-[20px] border-[1.5px] border-line bg-white p-4 sm:gap-6 sm:px-6">
      {partnership.logos.map((l) => (
        <li key={l.src}>
          <Image src={l.src} alt={l.alt} width={l.width} height={l.height} sizes="180px" className="mx-auto h-auto w-full max-w-[150px]" />
        </li>
      ))}
    </ul>
  );
}

const card = (key: (typeof trackRecord.cards)[number]["key"]) => trackRecord.cards.find((c) => c.key === key)!;

/** Projects with their own photos. The MoU has its own section on the page, so it is left out here. */
export function Projects() {
  const land = landRecordsPage.photo;
  return (
    <section aria-labelledby="projects-title" className="relative isolate overflow-hidden bg-navy py-8 lg:py-12">
      <Image src="/assets/sections/about-backdrop.svg" alt="" fill unoptimized className="-z-10 object-cover" />
      <div className="container-site">
        <SplitHeading id="projects-title" first="Some of" second="our projects" tone="dark" />
        <ul className="reveal mt-6 grid gap-5 lg:mt-8 lg:grid-cols-2">
          <ProjectCard item={card("kumbh")} photo={kumbhPage.lostFound.photo} />
          <ProjectCard item={card("land")} photo={land} />
          <ProjectCard item={card("training")} wide />
        </ul>
      </div>
    </section>
  );
}

function ProjectCard({ item, photo, wide = false }: { item: ReturnType<typeof card>; photo?: { src: string; alt: string }; wide?: boolean }) {
  return (
    <li className={`group/project relative isolate flex flex-col overflow-hidden rounded-[28px] border-[1.5px] border-navy-line bg-navy-deep ${wide ? "lg:col-span-2" : ""} ${hoverLiftDark}`}>
      {photo ? (
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 650px, 100vw" className="object-cover transition-[scale] duration-700 group-hover/project:scale-105 motion-reduce:transition-none motion-reduce:group-hover/project:scale-100" />
          <span aria-hidden className="absolute inset-0 bg-linear-to-t from-navy-deep to-transparent to-45%" />
        </div>
      ) : (
        <span aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(40%_120%_at_100%_50%,rgba(124,92,255,0.4),transparent),radial-gradient(40%_120%_at_0%_50%,rgba(46,75,255,0.35),transparent)]" />
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="font-heading text-xl leading-[1.25] font-bold text-white sm:text-2xl">
          {/* The link covers the whole card. */}
          <Link href={item.href} className="after:absolute after:inset-0 after:rounded-[26px]">
            {item.title}
          </Link>
        </h3>
        <p className="mt-3 mb-5 max-w-[760px] font-body text-base leading-[26px] text-on-dark">{item.body}</p>
        <ul aria-label={`${item.title} highlights`} className="mt-auto flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <li key={t} className="rounded-full border border-cyan/25 bg-cyan/8 px-3 py-1.5 text-[13px] leading-[normal] font-semibold text-cyan">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

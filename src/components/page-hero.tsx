import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Action } from "@/content/pages";
import { routes } from "@/content/site";
import { NeuralField } from "./ai-motion";
import { Icon } from "./ui";

/** Decorative: the page's icon at the centre of two slowly turning rings. */
function OrbitIcon({ icon }: { icon: string }) {
  return (
    <div aria-hidden className="relative mx-auto hidden size-[380px] items-center justify-center lg:flex">
      <span className="absolute inset-0 rounded-full border border-navy-line bg-brand/5" />
      <span className="absolute inset-0 animate-[spin_26s_linear_infinite] rounded-full motion-reduce:animate-none">
        <span className="absolute top-1/2 -left-1.5 size-3 rounded-full bg-cyan shadow-[0_0_14px_#46d3ff]" />
      </span>
      <span className="absolute inset-[62px] animate-[spin_18s_linear_infinite_reverse] rounded-full border border-dashed border-violet/50 motion-reduce:animate-none">
        <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-violet shadow-[0_0_14px_#7c5cff]" />
      </span>
      <span className="absolute size-44 rounded-full bg-brand/30 blur-3xl" />
      <Icon name={icon} size={132} className="relative" />
    </div>
  );
}

const actionClass = "group inline-flex h-[55.6px] items-center gap-2 rounded-[40px] px-7 font-display text-base font-semibold leading-[1.6] text-white";

/** Dark opening section of every inner page. The first action is the filled button. `visual` takes the right-hand column instead of `icon`. */
export function PageHero({ section, sectionHref, name, title, tagline, body, icon, visual, actions = [] }: { section?: string; sectionHref?: string; name: string; title: string; tagline?: string; body?: string; icon?: string; visual?: ReactNode; actions?: Action[] }) {
  return (
    <section id="top" aria-labelledby="page-title" className="relative isolate overflow-hidden bg-navy">
      <Image src="/assets/sections/about-backdrop.svg" alt="" fill unoptimized className="-z-10 object-cover" />
      <NeuralField />
      <div className={`container-site grid items-center gap-14 pt-[104px] pb-10 lg:pt-[130px] lg:pb-14 ${visual ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]" : icon ? "lg:grid-cols-[minmax(0,1fr)_380px]" : ""}`}>
        <div className="max-w-[780px]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm leading-[normal] font-medium text-on-dark">
              <li>
                <Link href={routes.home} className="hover:text-white">
                  Home
                </Link>
              </li>
              {section && (
                <li className="flex gap-2.5">
                  <span aria-hidden>/</span>
                  {sectionHref ? (
                    <Link href={sectionHref} className="hover:text-white">
                      {section}
                    </Link>
                  ) : (
                    section
                  )}
                </li>
              )}
              <li className="flex gap-2.5">
                <span aria-hidden>/</span>
                <span aria-current="page" className="text-cyan">
                  {name}
                </span>
              </li>
            </ol>
          </nav>
          <h1 id="page-title" className="text-hero-gradient mt-5 animate-rise pb-1 font-heading text-[27px] leading-[1.14] font-bold text-balance sm:text-[36px] xl:text-[50px]">
            {title}
          </h1>
          {tagline && <p className="mt-3 animate-rise font-accent text-[19px] leading-[1.35] font-medium text-hero-eyebrow italic sm:text-[22px] xl:text-[26px]">{tagline}</p>}
          {body && <p className="mt-5 max-w-[700px] animate-rise font-body text-[17px] leading-7 text-hero-copy [animation-delay:120ms]">{body}</p>}
          {actions.length > 0 && (
            <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
              {actions.map((a, i) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className={`${actionClass} ${i === 0 ? "bg-hero-button shadow-[0_10px_25px_-10px_rgba(31,61,242,0.67)] transition-transform hover:-translate-y-0.5" : "border border-white/55 bg-white/8 transition-colors hover:bg-white/14"}`}
                >
                  {a.label}
                  <Icon name="arrow-right-sm" size={14} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          )}
        </div>
        {visual ?? (icon && <OrbitIcon icon={icon} />)}
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { posts, routes } from "@/content/site";
import { ArrowPill, Icon, SectionChip, SplitHeading, hoverLiftLight } from "./ui";

/** Figma article cards, not yet confirmed as approved posts. Rendered only in draft preview. */
export function Insights() {
  const f = posts.featured;
  return (
    <section id="insights" aria-labelledby="insights-title" className="bg-white py-8 lg:py-12">
      <div className="container-site">
        <div className="reveal grid gap-8 lg:grid-cols-[800px_1fr]">
          <div>
            <SectionChip surface>Latest insights</SectionChip>
            <SplitHeading id="insights-title" first="Ideas Worth" second="Exploring" className="mt-[17px]" />
          </div>
          <div className="lg:pt-[76px]">
            <p className="max-w-[520px] font-body text-lg leading-[29px] text-muted">
              Clear insights, real data and practical ideas to help you understand, build and scale AI in your business.
            </p>
            <ArrowPill href={routes.blog} arrow="arrow-circle-44b" className="mt-[22px] text-[15px]">
              See All Posts
            </ArrowPill>
          </div>
        </div>

        <div className="reveal mt-8 grid gap-6 lg:mt-10 lg:grid-cols-2">
          <article className="group/post relative isolate flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] bg-ink p-7 lg:min-h-[520px]">
            <Image src={f.image} alt={f.alt} fill sizes="(min-width: 1024px) 648px, 100vw" className="-z-20 object-cover transition-transform duration-700 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover/post:scale-105 motion-reduce:scale-100" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,10,34,0.10)_0%,rgba(6,10,34,0.15)_45%,rgba(6,10,34,0.92)_100%)]" />
            <div className="flex flex-wrap gap-3.5">
              <span className="bg-brand-gradient rounded-full px-3 py-1.5 text-xs leading-[normal] font-semibold text-white">Featured</span>
              <span className="rounded-full border border-white/30 bg-white/16 px-3 py-1.5 text-xs leading-[normal] font-semibold text-white">{f.tag}</span>
            </div>
            <div className="flex items-end justify-between gap-6 pl-1">
              <div className="max-w-[500px]">
                <time dateTime={f.iso} className="text-[13px] leading-[normal] font-medium text-on-dark-soft">
                  {f.date}
                </time>
                <h3 className="mt-2 font-heading text-[22px] leading-[1.11] font-bold text-white md:text-[32px] xl:text-4xl">
                  <Link href={routes.blog} className="after:absolute after:inset-0">
                    {f.title}
                  </Link>
                </h3>
              </div>
              <Icon name="read-arrow" size={48} className="mr-1 mb-1 shrink-0" />
            </div>
          </article>

          <div className="flex flex-col gap-4">
            {posts.more.map((p) => (
              <article key={p.title} className={`group/post relative flex flex-col gap-6 rounded-[28px] border border-line bg-surface p-3 ${hoverLiftLight} sm:min-h-[252px] sm:flex-row sm:gap-7`}>
                <div className="relative h-[200px] shrink-0 overflow-hidden rounded-[20px] sm:h-auto sm:w-[240px]">
                  <Image src={p.image} alt={p.alt} fill sizes="240px" className="object-cover transition-transform duration-700 group-hover/post:scale-105 motion-reduce:scale-100" />
                </div>
                <div className="px-3 pb-4 sm:px-0 sm:pt-5 sm:pb-0">
                  <span className="inline-block rounded-full bg-brand/10 px-3 py-1.5 text-xs leading-[normal] font-semibold text-brand">{p.tag}</span>
                  <time dateTime={p.iso} className="mt-[17px] block text-[13px] leading-[normal] font-medium text-subtle">
                    {p.date}
                  </time>
                  <h3 className="mt-2 max-w-[330px] font-heading text-[22px] leading-[1.15] font-bold md:text-[28px] md:leading-8 text-ink">{p.title}</h3>
                  <Link href={routes.blog} className="group mt-8 inline-flex items-center gap-2 text-sm leading-[normal] font-semibold text-brand after:absolute after:inset-0">
                    Read article
                    <Icon name="arrow-right-blue" size={[13, 10]} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

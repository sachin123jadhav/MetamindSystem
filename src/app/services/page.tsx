import Link from "next/link";
import { IndustrySteps } from "@/components/industry-parts";
import { PageHero } from "@/components/page-hero";
import { FooterSpacer, Icon, SplitHeading, hoverLiftLight } from "@/components/ui";
import { pageMetadata, servicePages, servicesOverview } from "@/content/pages";
import { routes, services } from "@/content/site";

export const metadata = pageMetadata(servicesOverview);

const pages = Object.values(servicePages);
const cards = services.map((s) => ({ ...s, page: pages.find((p) => p.name === s.label) }));

// Desktop rows of 2, 3 and 2: the outer rows are dark, the middle one light.
const isDark = (i: number) => i < 2 || i > 4;

export default function ServicesPage() {
  return (
    <>
      <PageHero name="All Services" title={servicesOverview.title} body={servicesOverview.body} icon="why-model-agnostic" actions={[{ label: "Talk to Our Experts", href: routes.contactForm }]} />
      <section aria-labelledby="services-title" className="relative isolate bg-surface py-8 lg:py-12">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(30%_36%_at_6%_40%,rgba(70,211,255,0.16),transparent),radial-gradient(34%_36%_at_94%_60%,rgba(124,92,255,0.16),transparent)]" />
        <div className="container-site">
          <SplitHeading id="services-title" first="All" second="Services" />
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:mt-8 lg:grid-cols-6">
            {cards.map(({ label, href, page }, i) => {
              const dark = isDark(i);
              return (
                <li
                  key={href}
                  className={`group/svc relative isolate flex flex-col overflow-hidden rounded-[28px] p-6 sm:p-8 md:max-lg:last:col-span-2 ${i > 1 && i < 5 ? "lg:col-span-2" : "lg:col-span-3"} ${
                    dark
                      ? "bg-navy shadow-[0_24px_48px_-20px_rgba(11,21,48,0.45)] transition-[translate,box-shadow] duration-300 [will-change:translate] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgba(46,75,255,0.6)] motion-reduce:hover:translate-y-0"
                      : `border-[1.5px] border-line bg-white shadow-[0_14px_36px_rgba(11,21,48,0.06)] ${hoverLiftLight}`
                  }`}
                >
                  {dark && <span aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_100%_100%,rgba(46,75,255,0.45),transparent),radial-gradient(40%_70%_at_0%_0%,rgba(124,92,255,0.3),transparent)]" />}
                  <div className="flex items-start justify-between">
                    {page && <Icon name={page.icon} size={56} />}
                    <span aria-hidden className={`font-display text-[40px] leading-none font-bold ${dark ? "text-white/20" : "text-ink/12"}`}>
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className={`mt-5 font-heading text-[22px] leading-[1.25] font-bold sm:text-2xl ${dark ? "text-white" : "text-ink"}`}>
                    {/* The link covers the whole card. */}
                    <Link href={href} className={`after:absolute after:inset-0 after:rounded-[28px] ${dark ? "" : "focus-visible:outline-brand!"}`}>
                      {label}
                    </Link>
                  </h3>
                  <p className={`mt-2.5 font-body text-base leading-[26px] ${dark ? "text-on-dark-soft" : "text-muted"}`}>{page?.seo.description}</p>
                  <ul className="mt-5 flex flex-col gap-2.5">
                    {page?.deliver.slice(0, 3).map((d) => (
                      <li key={d} className={`flex items-center gap-2.5 text-[15px] leading-[1.4] font-medium ${dark ? "text-white" : "text-ink"}`}>
                        <Icon name={dark ? "check-cyan" : "check-blue"} size={20} />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <span aria-hidden className={`mt-auto flex items-center gap-2 pt-6 text-[15px] font-semibold ${dark ? "text-cyan" : "text-brand"}`}>
                    Explore
                    <span className="transition-[translate] duration-300 group-hover/svc:translate-x-1.5 motion-reduce:transition-none">→</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <IndustrySteps />
      <FooterSpacer />
    </>
  );
}

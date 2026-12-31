import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { FooterSpacer, Icon, SplitHeading, hoverLiftLight } from "@/components/ui";
import { pageMetadata, productPages, productsOverview } from "@/content/pages";
import { products, routes } from "@/content/site";
import { workfusion } from "@/content/workfusion";

export const metadata = pageMetadata(productsOverview);

const highlights = (key: (typeof products)[number]["key"]) => (key === "hrms" ? workfusion.features.map((f) => f.tag.split(" · ")[1]) : productPages[key].features).slice(0, 3);

export default function ProductsPage() {
  return (
    <>
      <PageHero name="All Products" title={productsOverview.title} body={productsOverview.body} icon="product-mini-erp" actions={[{ label: "Book a Demo", href: routes.contactForm }]} />
      <section aria-labelledby="products-title" className="relative isolate bg-surface py-8 lg:py-12">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(30%_36%_at_6%_40%,rgba(70,211,255,0.16),transparent),radial-gradient(34%_36%_at_94%_60%,rgba(124,92,255,0.16),transparent)]" />
        <div className="container-site">
          <SplitHeading id="products-title" first="All" second="Products" />
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:mt-8">
            {products.map((p, i) => {
              // Dark cards sit on the diagonal.
              const dark = i === 0 || i === 3;
              return (
                <li
                  key={p.key}
                  className={`group/product relative isolate flex flex-col overflow-hidden rounded-[28px] p-6 sm:p-8 ${
                    dark
                      ? "bg-navy shadow-[0_24px_48px_-20px_rgba(11,21,48,0.45)] transition-[translate,box-shadow] duration-300 [will-change:translate] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgba(46,75,255,0.6)] motion-reduce:hover:translate-y-0"
                      : `border-[1.5px] border-line bg-white shadow-[0_14px_36px_rgba(11,21,48,0.06)] ${hoverLiftLight}`
                  }`}
                >
                  {dark && <span aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_100%_100%,rgba(46,75,255,0.45),transparent),radial-gradient(40%_70%_at_0%_0%,rgba(124,92,255,0.3),transparent)]" />}
                  <div className="flex items-center justify-between gap-4">
                    <Icon name={p.icon} size={60} />
                    <span className={`rounded-full px-3.5 py-1.5 text-[13px] leading-[normal] font-semibold ${dark ? "border border-white/14 bg-white/8 text-white" : "bg-pill text-brand"}`}>{p.tag}</span>
                  </div>
                  <h3 className={`mt-5 font-heading text-2xl leading-[1.25] font-bold sm:text-[28px] ${dark ? "text-white" : "text-ink"}`}>
                    {/* The link covers the whole card. */}
                    <Link href={p.href} className={`after:absolute after:inset-0 after:rounded-[28px] ${dark ? "" : "focus-visible:outline-brand!"}`}>
                      {p.name}
                    </Link>
                  </h3>
                  <p className={`mt-2.5 font-body text-[17px] leading-7 ${dark ? "text-on-dark-soft" : "text-muted"}`}>{p.body}</p>
                  <ul className="mt-5 flex flex-col gap-2.5">
                    {highlights(p.key).map((h) => (
                      <li key={h} className={`flex items-center gap-2.5 text-[15px] leading-[1.4] font-medium ${dark ? "text-white" : "text-ink"}`}>
                        <Icon name={dark ? "check-cyan" : "check-blue"} size={20} />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <span aria-hidden className={`mt-auto flex items-center gap-2 pt-6 text-[15px] font-semibold ${dark ? "text-cyan" : "text-brand"}`}>
                    Explore
                    <span className="transition-[translate] duration-300 group-hover/product:translate-x-1.5 motion-reduce:transition-none">→</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <FooterSpacer />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { aboutFeatures, products, routes } from "@/content/site";
import { NeuralField } from "./ai-motion";
import { Eyebrow, Icon, SplitHeading, hoverLiftDark } from "./ui";

const tones = {
  mint: { pill: "bg-mint/14 text-mint", disc: "bg-mint" },
  lavender: { pill: "bg-lavender/14 text-lavender", disc: "bg-lavender" },
  cyan: { pill: "bg-cyan/14 text-cyan", disc: "bg-cyan" },
  periwinkle: { pill: "bg-hero-eyebrow/14 text-hero-eyebrow", disc: "bg-hero-eyebrow" },
} as const;

type Product = (typeof products)[number];

function ProductCard({ p }: { p: Product }) {
  const t = tones[p.tone];
  return (
    <li className={`group/product relative isolate flex flex-col overflow-hidden rounded-3xl border-[1.5px] border-navy-line bg-navy-deep p-6 xl:min-h-[272px] ${hoverLiftDark}`}>
      <span aria-hidden className={`absolute -top-[110px] -right-[110px] -z-10 size-[260px] rounded-full opacity-10 transition-transform duration-500 group-hover/product:scale-125 ${t.disc}`} />
      <span aria-hidden className={`absolute -top-[60px] -right-[60px] -z-10 size-[150px] rounded-full opacity-14 ${t.disc}`} />
      <div className="flex items-start justify-between">
        <Icon name={p.icon} size={48} />
        <Icon name="product-arrow" size={40} className="transition-transform duration-300 group-hover/product:rotate-45 motion-reduce:rotate-0" />
      </div>
      <h4 className="mt-4 font-heading text-[22px] sm:text-[26px] leading-[normal] font-bold text-white">
        {/* The link covers the whole card. */}
        <Link href={p.href} className="after:absolute after:inset-0 after:rounded-3xl">
          {p.name}
        </Link>
      </h4>
      <span className={`mt-1.5 w-fit rounded-full px-[11px] py-[5px] text-[11px] leading-[normal] font-semibold ${t.pill}`}>{p.tag}</span>
      <p className="mt-3 mb-3.5 font-body text-sm leading-[21px] text-on-dark">{p.body}</p>
      <div className="mt-auto">
        <FeaturePill p={p} />
      </div>
    </li>
  );
}

function FeaturePill({ p }: { p: Product }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/6 px-[11px] py-1.5 text-xs leading-[normal] font-semibold text-white">
      <Icon name={p.spark} size={10} />
      {p.feature}
    </span>
  );
}

export function AboutProducts() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden bg-navy py-8 lg:py-12">
      <Image src="/assets/sections/about-backdrop.svg" alt="" width={1920} height={790} unoptimized className="absolute top-0 left-1/2 -z-10 h-full w-[1920px] max-w-none -translate-x-1/2 object-cover" />
      <NeuralField />
      <div className="container-site grid items-start gap-14 xl:grid-cols-[580px_1fr] xl:gap-[120px]">
        <div className="reveal">
          <Eyebrow>About Metamind Systems</Eyebrow>
          <SplitHeading id="about-title" first="Engineering Intelligence." second="Enabling Innovation." tone="dark" accent="rajdhani" className="mt-[13px]" />
          <div className="mt-[18px] flex max-w-[560px] flex-col gap-4 font-body text-[17px] leading-7 text-on-dark">
            <p>
              Metamind Systems Private Limited is a Pune-based technology company that builds AI-powered software products and custom solutions for government, PSUs and enterprises. With a US office in Texas, we combine years of software and e-governance delivery with an applied AI lab.
            </p>
            <p>
              We are part of a three-way MoU with Bharat Electronics Limited (BEL) and Persistent Systems to develop AI, analytics and cyber security solutions. Our approach is simple: run AI where your data is safe, often on local or sovereign models so you keep control, and prove the value with numbers before scaling.
            </p>
          </div>
          <ul className="mt-7 grid gap-x-3.5 gap-y-3 sm:grid-cols-2 sm:pr-1">
            {aboutFeatures.map((f) => (
              <li key={f.label} className="flex h-[46px] items-center gap-2.5 rounded-[14px] border border-white/9 bg-white/4 px-2 transition-colors duration-300 hover:border-cyan/35 hover:bg-white/[0.07]">
                <Icon name={f.icon} size={30} />
                <span className="text-sm leading-[normal] font-medium text-[#e6e9f8]">{f.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-[42px] flex flex-wrap items-center gap-3.5">
            <Link
              href={routes.about}
              className="bg-brand-gradient group inline-flex h-[50px] items-center gap-2.5 rounded-full pr-[22px] pl-[26px] text-[15px] leading-[normal] font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Discover Metamind Systems
              <Icon name="arrow-right-white" size={[13, 10]} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={routes.products}
              className="inline-flex h-[52px] items-center rounded-full border border-white/30 bg-white/6 px-[26px] text-[15px] leading-[normal] font-semibold text-white transition-colors hover:bg-white/12"
            >
              Explore Our Products
            </Link>
          </div>
        </div>

        <div id="products" className="xl:-mt-2">
          <h3 className="text-xs leading-[normal] font-semibold tracking-[0.1em] text-on-dark-muted uppercase">Our products</h3>
          <ul className="reveal mt-[15px] grid gap-4 sm:grid-cols-2">
            {products.map((p) => (
              <ProductCard key={p.key} p={p} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

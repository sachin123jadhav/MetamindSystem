import Image from "next/image";
import { aboutFeatures, products, routes } from "@/content/site";
import { NeuralField, VitalsLiveOverlay } from "./ai-motion";
import { Eyebrow, Icon, SplitHeading, hoverLiftDark } from "./ui";

const tones = {
  mint: { pill: "bg-mint/14 text-mint", disc: "bg-mint" },
  lavender: { pill: "bg-lavender/14 text-lavender", disc: "bg-lavender" },
  cyan: { pill: "bg-cyan/14 text-cyan", disc: "bg-cyan" },
} as const;

type Product = (typeof products)[number];

function ProductCard({ p, wide = false }: { p: Product; wide?: boolean }) {
  const t = tones[p.tone];
  return (
    <li className={`group/product relative isolate overflow-hidden rounded-3xl border-[1.5px] border-navy-line bg-navy-deep p-6 ${hoverLiftDark} ${wide ? "sm:col-span-2 lg:min-h-[262px]" : "lg:min-h-[272px]"}`}>
      <span aria-hidden className={`absolute -top-[110px] -right-[110px] -z-10 size-[260px] rounded-full opacity-10 transition-transform duration-500 group-hover/product:scale-125 ${t.disc}`} />
      <span aria-hidden className={`absolute -top-[60px] -right-[60px] -z-10 size-[150px] rounded-full opacity-14 ${t.disc}`} />
      <div className="flex items-start justify-between">
        <Icon name={p.icon} size={48} />
        <Icon name="product-arrow" size={40} className="transition-transform duration-300 group-hover/product:rotate-45 motion-reduce:rotate-0" />
      </div>
      <div className={wide ? "flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between" : ""}>
        <div>
          <h4 className={`mt-4 font-display leading-[normal] font-bold text-white ${wide ? "text-[32px]" : "text-[26px]"}`}>{p.name}</h4>
          <div className={`flex flex-wrap items-center gap-2 ${wide ? "mt-1.5" : "mt-1.5"}`}>
            <span className={`rounded-full px-[11px] py-[5px] text-[11px] leading-[normal] font-semibold ${t.pill}`}>{p.tag}</span>
            {wide && <FeaturePill p={p} />}
          </div>
          <p className={`${wide ? "mt-2" : "mt-3"} font-body text-sm leading-[21px] text-on-dark ${wide ? "max-w-[330px]" : "max-w-[254px]"}`}>{p.body}</p>
          {!wide && (
            <div className="mt-3.5">
              <FeaturePill p={p} />
            </div>
          )}
        </div>
        {wide && (
          <div className="relative shrink-0 sm:mt-1.5">
          <Image
            src="/assets/sections/vitals-preview.svg"
            alt="Patient vitals preview: live heart-rate trace at 72 bpm with an AI triage check"
            width={214}
            height={130}
            unoptimized
          />
          <VitalsLiveOverlay />
          </div>
        )}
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
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden bg-navy py-20 lg:py-[120px]">
      <Image src="/assets/sections/about-backdrop.svg" alt="" width={1920} height={790} unoptimized className="absolute top-0 left-1/2 -z-10 h-full w-[1920px] max-w-none -translate-x-1/2 object-cover" />
      <NeuralField />
      <div className="container-site grid items-start gap-14 lg:grid-cols-[580px_1fr] xl:gap-[120px]">
        <div className="reveal">
          <Eyebrow>About Metamind</Eyebrow>
          <SplitHeading id="about-title" first="Engineering Intelligence." second="Enabling Innovation." tone="dark" accent="rajdhani" className="mt-[13px]" />
          <p className="mt-[18px] max-w-[560px] font-body text-[17px] leading-7 text-on-dark">
            Metamind Systems is an IT company that builds AI-powered software products and custom solutions. We embed intelligence into the platforms organisations run on every day — from digital health to HR and document management.
          </p>
          <ul className="mt-7 grid gap-x-3.5 gap-y-3 sm:grid-cols-2 sm:pr-1">
            {aboutFeatures.map((f) => (
              <li key={f.label} className="flex h-[46px] items-center gap-2.5 rounded-[14px] border border-white/9 bg-white/4 px-2 transition-colors duration-300 hover:border-cyan/35 hover:bg-white/[0.07]">
                <Icon name={f.icon} size={30} />
                <span className="text-sm leading-[normal] font-medium text-[#e6e9f8]">{f.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-[42px] flex flex-wrap items-center gap-3.5">
            <a
              href={routes.about}
              className="bg-brand-gradient group inline-flex h-[50px] items-center gap-2.5 rounded-full pr-[22px] pl-[26px] text-[15px] leading-[normal] font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Discover Metamind
              <Icon name="arrow-right-white" size={[13, 10]} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={routes.products}
              className="inline-flex h-[52px] items-center rounded-full border border-white/30 bg-white/6 px-[26px] text-[15px] leading-[normal] font-semibold text-white transition-colors hover:bg-white/12"
            >
              Explore Our Products
            </a>
          </div>
        </div>

        <div id="products" className="lg:-mt-[30px]">
          <h3 className="text-xs leading-[normal] font-semibold tracking-[0.1em] text-on-dark-muted uppercase">Our AI-powered products</h3>
          <ul className="reveal mt-[15px] grid gap-4 sm:grid-cols-2">
            {products.map((p, i) => (
              <ProductCard key={p.key} p={p} wide={i === 0} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

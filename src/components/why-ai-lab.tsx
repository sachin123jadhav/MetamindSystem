import Image from "next/image";
import { whyTiles } from "@/content/site";
import { ModelRouterFlow, NeuralField } from "./ai-motion";
import { Eyebrow, Icon, SplitHeading, hoverLiftDark } from "./ui";

export function WhyAiLab() {
  return (
    <section aria-labelledby="why-title" className="relative isolate overflow-hidden bg-navy py-20 lg:pt-[110px] lg:pb-[120px]">
      <Image src="/assets/sections/why-backdrop.svg" alt="" width={1920} height={890} unoptimized className="absolute top-0 left-1/2 -z-10 h-[890px] w-[1920px] max-w-none -translate-x-1/2" />
      <NeuralField />
      <div className="container-site grid items-start gap-14 lg:grid-cols-[560px_1fr] xl:gap-[140px]">
        <div className="reveal">
          <Eyebrow>Why AI Lab India</Eyebrow>
          <SplitHeading id="why-title" first="Production-Grade AI," second="Built Around Your Needs" tone="dark" accent="rajdhani" className="mt-3" />
          <p className="mt-[18px] max-w-[560px] font-body text-[17px] leading-7 text-on-dark">
            We design, build and run AI systems that solve real business problems — each task routed to the right model, measured against a baseline, and scaled only when the evidence says so.
          </p>
          <ul className="mt-9 grid gap-x-4 gap-y-[13px] sm:grid-cols-2">
            {whyTiles.map((t) => (
              <li key={t.title} className={`group/tile rounded-[20px] border border-white/10 bg-white/4 p-5 hover:bg-white/[0.07] sm:min-h-[199px] ${hoverLiftDark}`}>
                <Icon name={t.icon} size={46} className="transition-transform duration-300 group-hover/tile:scale-110 motion-reduce:scale-100" />
                <h3 className="mt-4 font-display text-[21px] leading-[normal] font-semibold text-white">{t.title}</h3>
                <p className="mt-[5px] max-w-[232px] font-body text-sm leading-[21px] text-[#9aa4c9]">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal relative mx-auto w-full max-w-[710px] lg:-mt-10 lg:-mr-10">
        <Image
          src="/assets/sections/model-router.svg"
          alt="Model Router illustration: an incoming task (clinical notes summary, healthcare) routed to the Indian Sovereign tier, alongside Global Frontier and Open-Weight, then through the delivery method Teach, Baseline, Pilot, Evidence and Scale."
          width={710}
          height={787}
          unoptimized
          className="h-auto w-full"
        />
        <ModelRouterFlow />
        </div>
      </div>
    </section>
  );
}

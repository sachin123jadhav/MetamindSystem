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
          <Eyebrow>Why Metamind AI Lab</Eyebrow>
          <SplitHeading id="why-title" first="Production-Grade AI," second="Built Around Your Needs" tone="dark" accent="rajdhani" className="mt-3" />
          <p className="mt-[18px] max-w-[560px] font-body text-[17px] leading-7 text-on-dark">
            We design, build and run AI systems that solve real business problems. Each task goes to the right model, is measured against a baseline, and scales only when the evidence says so.
          </p>
          <ul className="mt-9 grid gap-x-4 gap-y-[13px] sm:grid-cols-2">
            {whyTiles.map((t) => (
              <li key={t.title} className={`group/tile rounded-[20px] border border-white/10 bg-white/4 p-5 hover:bg-white/[0.07] sm:min-h-[199px] ${hoverLiftDark}`}>
                <Icon name={t.icon} size={46} className="transition-transform duration-300 group-hover/tile:scale-110 motion-reduce:scale-100" />
                <h3 className="mt-4 font-heading text-[21px] leading-[normal] font-semibold text-white">{t.title}</h3>
                <p className="mt-[5px] max-w-[232px] font-body text-sm leading-[21px] text-[#9aa4c9]">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal relative mx-auto w-full max-w-[710px] lg:-mt-10 lg:-mr-10">
        <Image
          src="/assets/sections/model-router.svg"
          alt="A clinical-notes summary task is routed to an Indian sovereign model, then moves through Metamind AI Lab’s five delivery stages: Teach, Baseline, Pilot, Evidence, Scale."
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

import { AboutProducts } from "@/components/about-products";
import { MotionToggle } from "@/components/ai-motion";
import { AskAiLauncher } from "@/components/ask-ai-launcher";
import { CapabilityRibbons } from "@/components/capability-ribbons";
import { Capabilities } from "@/components/capabilities";
import { FaqContact } from "@/components/faq-contact";
import { Hero, ImpactStrip } from "@/components/hero";
import { IndustriesCarousel } from "@/components/industries-carousel";
import { Insights } from "@/components/insights";
import { ModelTiers } from "@/components/model-tiers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Testimonials } from "@/components/testimonials";
import { WhyAiLab } from "@/components/why-ai-lab";
import { showDraftContent } from "@/lib/flags";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-full bg-white px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <div className="bg-surface">
          <ImpactStrip />
          <IndustriesCarousel />
        </div>
        <WhyAiLab />
        <CapabilityRibbons />
        <ModelTiers />
        <AboutProducts />
        <Capabilities />
        {showDraftContent && <Testimonials />}
        <FaqContact />
        {showDraftContent ? <Insights /> : <div aria-hidden className="h-[102px] bg-surface" />}
      </main>
      <SiteFooter />
      <MotionToggle />
      {showDraftContent && <AskAiLauncher />}
    </>
  );
}

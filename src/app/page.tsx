import type { Metadata } from "next";
import { AboutProducts } from "@/components/about-products";
import { CapabilityRibbons } from "@/components/capability-ribbons";
import { Capabilities } from "@/components/capabilities";
import { Customers } from "@/components/customers";
import { FaqContact } from "@/components/faq-contact";
import { Hero, ImpactStrip } from "@/components/hero";
import { IndustriesCarousel } from "@/components/industries-carousel";
import { Insights } from "@/components/insights";
import { KumbhSection } from "@/components/kumbh-section";
import { ModelTiers } from "@/components/model-tiers";
import { Partnership } from "@/components/partnership";
import { Testimonials } from "@/components/testimonials";
import { TrackRecord } from "@/components/track-record";
import { FooterSpacer } from "@/components/ui";
import { WhyAiLab } from "@/components/why-ai-lab";
import { showDraftContent } from "@/lib/flags";

export const metadata: Metadata = {
  title: "Metamind Systems | Applied & Sovereign AI Solutions, Pune",
  description:
    "Metamind Systems builds production AI, LLM and software solutions for government, healthcare and enterprise, on global, Indian sovereign or self-hosted models.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <div className="bg-surface">
        <ImpactStrip />
        <Partnership />
        <IndustriesCarousel />
      </div>
      <WhyAiLab />
      <CapabilityRibbons />
      <ModelTiers />
      <AboutProducts />
      <TrackRecord />
      <Capabilities />
      {showDraftContent && <Testimonials />}
      <FaqContact />
      {showDraftContent && <Insights />}
      <KumbhSection />
      <Customers />
      <FooterSpacer />
    </>
  );
}

import { IndustryCard, IndustrySteps } from "@/components/industry-parts";
import { PageHero } from "@/components/page-hero";
import { FooterSpacer, Section, SplitHeading } from "@/components/ui";
import { industriesOverview } from "@/content/industries";
import { pageMetadata } from "@/content/pages";
import { industries, routes } from "@/content/site";

export const metadata = pageMetadata(industriesOverview);

export default function IndustriesPage() {
  return (
    <>
      <PageHero name="Industries" title={industriesOverview.title} body={industriesOverview.body} actions={[{ label: "Talk to Our Experts", href: routes.contactForm }]} />
      <Section aria-labelledby="industries-title" tone="surface">
        <div className="container-site">
          <SplitHeading id="industries-title" first="Industries" second="We Serve" />
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <IndustryCard key={ind.slug} industry={ind} index={i} />
            ))}
          </ul>
        </div>
      </Section>
      <IndustrySteps />
      <FooterSpacer />
    </>
  );
}

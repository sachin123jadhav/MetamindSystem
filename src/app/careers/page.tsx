import { CardListSection } from "@/components/inner-pages";
import { PageHero } from "@/components/page-hero";
import { FooterSpacer, Icon, SplitHeading } from "@/components/ui";
import { careersPage, pageMetadata } from "@/content/pages";
import { contact } from "@/content/site";

export const metadata = pageMetadata(careersPage);

export default function CareersPage() {
  return (
    <>
      <PageHero name="Careers" title={careersPage.title} body={careersPage.body} actions={[careersPage.apply]} />
      <CardListSection id="roles-title" heading={["Roles we", "hire for"]} items={careersPage.roles} />
      <section aria-labelledby="why-join-title" className="bg-white py-8 lg:py-12">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <SplitHeading id="why-join-title" first="Why" second="join" />
            <ul className="mt-8 flex flex-col gap-5">
              {careersPage.why.map((w) => (
                <li key={w} className="flex items-start gap-4 text-lg leading-[1.4] font-medium text-ink">
                  <Icon name="check-blue" size={26} />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal h-fit rounded-[28px] bg-ink p-7 sm:p-10">
            <h2 className="font-heading text-[22px] sm:text-[28px] leading-[1.2] font-bold text-white">How to apply</h2>
            <p className="mt-4 font-body text-[17px] leading-7 text-on-dark">
              Send your CV and a line about something you have built to{" "}
              <a href={careersPage.apply.href} className="font-semibold text-white underline [overflow-wrap:anywhere]">
                {contact.email.label}
              </a>{" "}
              with the subject “Careers”.
            </p>
            <a href={careersPage.apply.href} className="bg-brand-gradient mt-8 inline-flex h-[52px] items-center rounded-full px-8 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5">
              {careersPage.apply.label}
            </a>
          </div>
        </div>
      </section>
      <FooterSpacer white />
    </>
  );
}

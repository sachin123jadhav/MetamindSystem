import { Fragment } from "react";
import { ContactMap } from "@/components/contact-map";
import { ContactCard } from "@/components/faq-contact";
import { PageHero } from "@/components/page-hero";
import { FooterSpacer, Icon, SplitHeading, hoverLiftLight } from "@/components/ui";
import { contactPage, pageMetadata } from "@/content/pages";
import { contact } from "@/content/site";

export const metadata = pageMetadata(contactPage);

const details: { icon: string; label: string; value: string; href?: string }[] = [
  { icon: "contact-phone", label: "Phone", value: contact.phone.label, href: contact.phone.href },
  { icon: "contact-email", label: "Email", value: contact.email.label, href: contact.email.href },
  { icon: "contact-india", label: "India office", value: contact.india },
  { icon: "contact-usa", label: "USA office", value: contact.usa },
];

export default function ContactPage() {
  return (
    <>
      <PageHero name="Contact Us" title={contactPage.title} body={contactPage.body} />
      <section aria-labelledby="touch-title" className="relative isolate bg-surface py-8 lg:py-12">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(36%_42%_at_10%_50%,rgba(70,211,255,0.16),transparent),radial-gradient(40%_44%_at_90%_50%,rgba(124,92,255,0.18),transparent)]" />
        <div className="container-site grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(400px,520px)] xl:gap-[60px]">
          <div className="flex flex-col gap-6">
            <SplitHeading id="touch-title" first="Get in" second="touch" />
            <ul className="grid gap-4 sm:max-lg:grid-cols-2 xl:grid-cols-2">
              {details.map((d) => (
                <li key={d.label} className={`relative flex items-start gap-4 rounded-3xl border-[1.5px] border-line bg-white p-5 shadow-[0_14px_36px_rgba(11,21,48,0.06)] sm:max-lg:block sm:p-6 xl:block ${d.href ? hoverLiftLight : ""}`}>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ink">
                    <Icon name={d.icon} size={40} />
                  </span>
                  <div className="min-w-0">
                  <h3 className="text-[13px] leading-[normal] font-semibold text-subtle sm:max-lg:mt-4 xl:mt-4">{d.label}</h3>
                  {d.href ? (
                    <a href={d.href} className="mt-1.5 block font-heading text-[15px] max-[359px]:text-[13px] leading-[1.4] font-semibold text-ink [overflow-wrap:anywhere] sm:text-base xl:text-lg after:absolute after:inset-0 after:rounded-3xl hover:text-brand focus-visible:outline-brand!">
                      {/* On the narrowest phones the email address breaks after the @, not mid-word. */}
                      {d.value.split("@").map((part, i) => (i ? <Fragment key={part}>@<wbr />{part}</Fragment> : part))}
                    </a>
                  ) : (
                    <p className="mt-1.5 text-base leading-[1.5] font-medium text-ink">{d.value}</p>
                  )}
                  </div>
                </li>
              ))}
            </ul>
            <ContactMap embed={contactPage.map.embed} link={contactPage.map.link} />
          </div>
          <div id="contact-form" className="h-fit">
            <ContactCard title="Send us a message" />
          </div>
        </div>
      </section>
      <FooterSpacer />
    </>
  );
}

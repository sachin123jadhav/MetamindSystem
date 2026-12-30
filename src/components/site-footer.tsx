import Image from "next/image";
import Link from "next/link";
import { contact, footer, productLinks, routes, services, social } from "@/content/site";
import { Icon } from "./ui";

// Figma sparkle positions inside the CTA band (x, y), 8×8 each.
const sparkles = [
  [760, 30], [897, 101], [1034, 172], [1171, 43], [788, 114], [925, 185], [1062, 56],
  [1199, 127], [816, 198], [953, 69], [1090, 140], [1227, 211], [844, 82], [981, 153],
];

const chipTone = { mint: "bg-mint/15 text-mint", lavender: "bg-lavender/15 text-lavender", cyan: "bg-cyan/15 text-cyan", periwinkle: "bg-hero-eyebrow/15 text-hero-eyebrow" } as const;

function CtaBand() {
  return (
    <div className="bg-cta-gradient relative isolate overflow-hidden rounded-[32px] px-7 py-10 lg:flex lg:h-[210px] lg:items-center lg:justify-between lg:px-14 lg:py-0">
      <span aria-hidden className="absolute -top-[200px] left-[940px] -z-10 size-[520px] rounded-full bg-white/8 max-lg:left-[60%]" />
      <span aria-hidden className="absolute -top-[90px] left-[1080px] -z-10 size-[280px] rounded-full bg-white/8 max-lg:left-[70%]" />
      <span aria-hidden className="absolute top-[150px] -left-[120px] -z-10 size-[300px] rounded-full bg-navy/15" />
      {sparkles.map(([x, y], i) => (
        <Image
          key={i}
          src="/assets/icons/sparkle-white.svg"
          alt=""
          width={8}
          height={8}
          unoptimized
          className="absolute -z-10 hidden animate-twinkle motion-reduce:animate-none lg:block"
          style={{ left: x, top: y, animationDelay: `${(i % 5) * 0.6}s` }}
        />
      ))}
      <div className="lg:-mt-2">
        <p className="text-xs leading-[normal] font-semibold tracking-[0.1em] text-[#dde2ff]">READY WHEN YOU ARE</p>
        <h2 className="mt-2.5 font-heading text-[32px] leading-[1.09] font-bold text-white sm:text-[44px]">Let’s put AI to work for your business.</h2>
        <p className="mt-2 text-base leading-[normal] text-[#dde2ff]">Start with a discovery workshop. Leave with a measured pilot plan.</p>
      </div>
      <div className="mt-7 flex flex-wrap gap-3.5 lg:mt-0">
        <Link
          href={routes.contact}
          className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-[26px] text-[15px] leading-[normal] font-semibold text-ink transition-transform hover:-translate-y-0.5"
        >
          Talk to Our Experts
          <Icon name="arrow-circle-dark-44" size={44} className="transition-transform group-hover:rotate-45" />
        </Link>
        <Link
          href={routes.products}
          className="inline-flex h-14 items-center rounded-full border border-white/50 bg-white/12 px-[26px] text-[15px] leading-[normal] font-semibold text-white transition-colors hover:bg-white/20"
        >
          Explore Products
        </Link>
      </div>
    </div>
  );
}

function FooterHeading({ children }: { children: string }) {
  return (
    <h2 className="font-heading text-xl leading-[26px] font-bold text-white">
      {children}
      <span aria-hidden className="bg-brand-gradient mt-1 block h-0.5 w-6" />
    </h2>
  );
}

const linkClass = "text-[15px] leading-[normal] text-on-dark transition-colors hover:text-white";

export function SiteFooter() {
  const socials = [
    { key: "linkedin", label: "LinkedIn", href: social.linkedin, icon: "social-linkedin" },
    { key: "instagram", label: "Instagram", href: social.instagram, icon: "social-instagram" },
  ].filter((s): s is typeof s & { href: string } => !!s.href);

  const contacts = [
    { icon: "contact-phone", label: "Phone", value: contact.phone.label, href: contact.phone.href },
    { icon: "contact-email", label: "Email", value: contact.email.label, href: contact.email.href },
    { icon: "contact-india", label: "India office", value: contact.india },
    { icon: "contact-usa", label: "USA office", value: contact.usa },
  ];

  return (
    <footer className="relative isolate bg-footer">
      <div className="container-site relative z-10 -mt-[102px]">
        <CtaBand />
      </div>
      <div className="container-site relative pt-[51px] pb-[110px] lg:pb-[165px]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.3fr)] lg:gap-8 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.7fr)_minmax(0,0.95fr)_minmax(0,1fr)_minmax(0,1.45fr)] xl:gap-6 min-[1400px]:grid-cols-[420px_180px_210px_230px_1fr] min-[1400px]:gap-0">
          <div className="sm:col-span-2 lg:col-span-4 xl:col-span-1">
            <Link href={routes.home} aria-label="Metamind Systems home" className="flex w-fit rounded-2xl bg-white px-[18px] py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
              <Image src="/assets/brand/logo.svg" alt="" width={210} height={60} unoptimized />
            </Link>
            <p className="mt-8 max-w-[340px] text-[15px] leading-6 text-on-dark-muted">{footer.blurb}</p>
            <p className="mt-4 font-display text-base leading-[normal] font-semibold tracking-[0.04em] text-white">{footer.tagline}</p>
            {socials.length > 0 && (
              <>
                <p className="mt-6 text-[13px] leading-[normal] font-semibold text-white">Follow us</p>
                <ul className="mt-2.5 flex gap-2.5">
                  {socials.map((s) => (
                    <li key={s.key}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Metamind Systems on ${s.label}`} className="block rounded-full">
                        <Icon name={s.icon} size={42} />
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <nav aria-label="Company" className="lg:pt-4">
            <FooterHeading>Company</FooterHeading>
            <ul className="mt-5 flex flex-col gap-[18px]">
              {footer.company.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Products" className="lg:pt-4">
            <FooterHeading>Products</FooterHeading>
            <ul className="mt-5 flex flex-col gap-[18px]">
              {productLinks.map((p) => (
                <li key={p.label} className="flex items-center gap-2">
                  <Link href={p.href} className={linkClass}>
                    {p.label}
                  </Link>
                  <span className={`rounded-full px-2 py-[3px] text-[10px] leading-[normal] font-semibold ${chipTone[p.tone]}`}>{p.tag}</span>
                </li>
              ))}
            </ul>
          </nav>

          <nav id="all-services" aria-label="Services" className="scroll-mt-32 lg:pt-4">
            <FooterHeading>Services</FooterHeading>
            <ul className="mt-5 flex flex-col gap-[18px]">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className={linkClass}>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:pt-4">
            <FooterHeading>Get in touch</FooterHeading>
            <ul className="mt-5 flex flex-col gap-[18px]">
              {contacts.map((c) => (
                <li key={c.label} className="flex items-center gap-3.5">
                  <Icon name={c.icon} size={40} className="shrink-0" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">
                    <span className="block text-xs leading-[normal] font-medium text-on-dark-muted">{c.label}</span>
                    {c.href ? (
                      <a href={c.href} className="mt-[3px] block text-sm leading-[normal] font-semibold text-white hover:underline">
                        {c.value}
                      </a>
                    ) : (
                      <span className="mt-[3px] block text-sm leading-[normal] font-semibold text-white">{c.value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/8 pt-7 text-sm leading-[normal] sm:flex-row sm:items-center sm:justify-between lg:mt-[34px]">
          <p className="text-on-dark-faint">{footer.copyright}</p>
          <p className="flex flex-wrap items-center gap-x-[18px] gap-y-2 font-medium text-on-dark-muted">
            <Link href={routes.privacy} className="hover:text-white">
              Privacy Policy
            </Link>
            <span aria-hidden>·</span>
            <Link href={routes.terms} className="hover:text-white">
              Terms of Use
            </Link>
            <span aria-hidden>·</span>
            <a href="#top" className="hover:text-white">
              Back to top ↑
            </a>
          </p>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <p
        className="absolute -bottom-[105px] left-1/2 -translate-x-1/2 bg-[linear-gradient(180deg,rgba(46,75,255,0.18)_0%,rgba(46,75,255,0)_100%)] bg-clip-text font-display text-[120px] leading-[normal] font-bold tracking-[0.06em] whitespace-nowrap text-transparent sm:text-[200px]"
      >
        METAMIND
      </p>
      </div>
    </footer>
  );
}

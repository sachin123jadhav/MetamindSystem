import Link from "next/link";
import { routes, tiers } from "@/content/site";
import { Icon, Section, SectionChip, SplitHeading, hoverLiftLight } from "./ui";

export function ModelTiers() {
  return (
    <Section id="model-tiers" aria-labelledby="tiers-title" tone="surface" space="bottom" className="pt-4 lg:pt-6">
      <div className="container-site">
        <div className="reveal grid gap-8 lg:grid-cols-[minmax(0,800px)_minmax(320px,1fr)]">
          <div>
            <SectionChip large>How we choose models</SectionChip>
            <SplitHeading id="tiers-title" first="Three Model Tiers," second="One Delivery Method" className="mt-4" />
          </div>
          <div className="lg:pt-20">
            <p className="max-w-[520px] font-body text-lg leading-[29px] text-muted">
              We route every task to the right model instead of betting your data on one vendor. You decide where your data may go; we pick the best model within that boundary.
            </p>
            <Link href={routes.contactForm} className="group mt-[18px] flex w-fit items-center gap-2 text-[15px] leading-[normal] font-semibold text-brand hover:underline">
              Not sure which tier fits? Talk to our experts
              <Icon name="arrow-right-blue" size={[13, 10]} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <ul className="reveal mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {tiers.map((t) => (
            <li
              key={t.n}
              className={`group/tier relative isolate overflow-hidden rounded-[28px] border-[1.5px] p-8 xl:min-h-[480px] ${t.dark ? "transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] [will-change:translate] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_rgba(46,75,255,0.4)] motion-reduce:hover:translate-y-0" : hoverLiftLight} ${
                t.dark ? "border-brand/50 bg-ink shadow-[0_24px_48px_rgba(46,75,255,0.28)]" : "border-line bg-white shadow-[0_12px_32px_rgba(11,21,48,0.06)]"
              }`}
            >
              {t.dark && (
                <>
                  <span aria-hidden className="absolute -top-[170px] left-[224px] -z-10 size-[360px] rounded-full bg-brand/18 transition-transform duration-700 group-hover/tier:scale-110" />
                  <span aria-hidden className="absolute -top-20 left-[304px] -z-10 size-[220px] rounded-full bg-violet/18" />
                </>
              )}
              <Icon name={t.icon} size={56} />
              <span aria-hidden className={`absolute top-3.5 right-8 font-display text-[72px] leading-[normal] font-bold ${t.dark ? "text-white/12" : "text-brand/10"}`}>
                {t.n}
              </span>
              {t.badge && (
                <p className="mt-5 flex w-fit rounded-full bg-cyan/15 px-3 py-[5px] text-xs leading-[normal] font-semibold text-cyan">{t.badge}</p>
              )}
              <p className={`text-[13px] leading-[normal] font-semibold tracking-[0.04em] ${t.badge ? "mt-[17px]" : "mt-[30px]"} ${t.dark ? "text-on-dark-muted" : "text-subtle"}`}>
                {t.tier}
              </p>
              <h3 className={`mt-1 font-heading text-[22px] md:text-[30px] xl:text-[34px] leading-[normal] font-bold ${t.dark ? "text-white" : "text-ink"}`}>{t.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${t.title} models`}>
                {t.providers.map((p) => (
                  <li
                    key={p}
                    className={`rounded-full px-3 py-1.5 text-[13px] leading-[normal] font-semibold ${t.dark ? "border border-white/14 bg-white/8 text-white" : "bg-pill text-brand"}`}
                  >
                    {p}
                  </li>
                ))}
              </ul>
              <p className={`mt-[22px] max-w-[360px] font-body text-base leading-[25px] ${t.dark ? "text-on-dark" : "text-muted"}`}>{t.body}</p>
              <hr className={`mt-6 border-0 border-t ${t.dark ? "border-white/10" : "border-line"}`} />
              <ul className="mt-5 flex flex-col gap-3" aria-label="Best for">
                {t.bestFor.map((b) => (
                  <li key={b} className={`flex items-center gap-3 text-[15px] leading-[normal] font-medium ${t.dark ? "text-white" : "text-ink"}`}>
                    <Icon name={t.dark ? "check-cyan" : "check-blue"} size={22} />
                    {b}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

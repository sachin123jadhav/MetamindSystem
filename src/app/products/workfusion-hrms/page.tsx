import Image from "next/image";
import { DemoVideo } from "@/components/demo-video";
import { PageHero } from "@/components/page-hero";
import { FooterSpacer, SplitHeading, hoverLiftDark, hoverLiftLight } from "@/components/ui";
import { AccessMock, HomeMock, PhoneMock, TimeMock } from "@/components/workfusion-mocks";
import { pageMetadata } from "@/content/pages";
import { routes } from "@/content/site";
import { workfusion } from "@/content/workfusion";

export const metadata = pageMetadata(workfusion);

const card = "rounded-3xl border-[1.5px] border-line bg-white shadow-[0_14px_36px_rgba(11,21,48,0.06)]";
const mocks = { access: <AccessMock />, time: <TimeMock />, mobile: <PhoneMock /> };

function Check({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <li className={`flex gap-3 font-body text-base leading-[26px] ${dark ? "text-on-dark-soft" : "text-muted"}`}>
      <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`mt-[3px] shrink-0 ${dark ? "text-cyan" : "text-brand"}`}>
        <path d="M4 10.5 8 14.5 16 6" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

function Plus() {
  return (
    <span aria-hidden className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-pill text-brand">
      <span className="h-0.5 w-3.5 rounded bg-current" />
      <span className="absolute h-3.5 w-0.5 rounded bg-current transition-[scale] duration-200 group-open/item:scale-y-0" />
    </span>
  );
}

export default function WorkFusionPage() {
  const { demo, stats, features, extras, modules, screens, buyers, reports, faqs } = workfusion;
  return (
    <>
      <PageHero section="Products" sectionHref={routes.products} name={workfusion.title} title={workfusion.title} tagline={workfusion.tagline} body={workfusion.body} actions={workfusion.actions} visual={<HomeMock />} />

      <section id="demo" aria-labelledby="demo-title" className="relative isolate bg-surface py-8 lg:py-12">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(34%_60%_at_8%_50%,rgba(70,211,255,0.16),transparent),radial-gradient(38%_60%_at_92%_50%,rgba(124,92,255,0.16),transparent)]" />
        <div className="container-site grid items-center gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] xl:gap-14">
          <div className="island-ring animate-none! relative isolate rounded-[28px] p-[3px]">
            <DemoVideo {...demo.video} />
          </div>
          <div>
            <SplitHeading id="demo-title" first={demo.title[0]} second={demo.title[1]} />
            <p className="mt-4 text-lg leading-[1.55] font-semibold text-ink">{demo.lead}</p>
            {demo.paragraphs.map((p) => (
              <p key={p} className="mt-3 font-body text-[17px] leading-7 text-muted">
                {p}
              </p>
            ))}
            <a
              href={demo.brochure.href}
              download
              className="bg-brand-gradient mt-6 inline-flex items-center gap-3 rounded-full px-6 py-4 text-[15px] leading-[normal] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(46,75,255,0.7)] transition-[translate,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-10px_rgba(46,75,255,0.85)] focus-visible:outline-brand! motion-reduce:hover:translate-y-0"
            >
              <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
              </svg>
              {demo.brochure.label}
              <span className="font-medium">({demo.brochure.note})</span>
            </a>
          </div>
        </div>
      </section>

      <section aria-label="WorkFusion HRMS in numbers" className="bg-surface pb-8 lg:pb-12">
        <ul className="container-site grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {stats.map((s) => (
            <li key={s.label} className={`p-5 sm:p-6 ${card}`}>
              <span className="text-brand-gradient block w-fit font-display text-[44px] leading-none font-bold sm:text-[56px]">{s.value}</span>
              <span className="mt-2 block text-[15px] leading-[1.4] font-semibold text-ink">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="features-title" className="bg-white py-8 lg:py-12">
        <div className="container-site">
          <SplitHeading id="features-title" first="Standout" second="features" />
          <div className="mt-6 flex flex-col gap-10 lg:mt-8 lg:gap-14">
            {features.map((f, i) => (
              <article key={f.key} className="grid items-center gap-6 lg:grid-cols-2 lg:gap-14">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <p className="w-fit rounded-full border border-brand/20 bg-surface px-3.5 py-1.5 text-[13px] leading-[normal] font-semibold text-brand">{f.tag}</p>
                  <h3 className="mt-4 font-heading text-2xl leading-[1.25] font-bold text-ink sm:text-[30px]">{f.title}</h3>
                  <p className="mt-3 font-body text-[17px] leading-7 text-muted">{f.body}</p>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {f.points.map((p) => (
                      <Check key={p}>{p}</Check>
                    ))}
                  </ul>
                </div>
                <div className="reveal">
                  {f.image ? (
                    <figure>
                      <div className="overflow-hidden rounded-3xl border border-line bg-surface p-2.5 shadow-[0_24px_60px_-24px_rgba(11,21,48,0.45)] sm:p-4">
                        <Image src={f.image.src} alt={f.image.alt} width={f.image.width} height={f.image.height} sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full rounded-2xl" />
                      </div>
                      <figcaption className="mt-3 text-[13px] leading-[1.5] text-muted">{f.image.caption}</figcaption>
                    </figure>
                  ) : (
                    mocks[f.key as keyof typeof mocks]
                  )}
                </div>
              </article>
            ))}
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14">
            {extras.map((e) => (
              <li key={e.title} className={`p-6 sm:p-7 ${card} ${hoverLiftLight}`}>
                <span aria-hidden className="bg-brand-gradient block h-1 w-12 rounded-full" />
                <h3 className="mt-4 font-heading text-xl leading-[1.3] font-bold text-ink">{e.title}</h3>
                <p className="mt-2 font-body text-base leading-[26px] text-muted">{e.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="modules-title" className="bg-surface py-8 lg:py-12">
        <div className="container-site">
          <SplitHeading id="modules-title" first="Thirteen modules," second="one login" />
          <p className="mt-4 font-body text-[17px] leading-7 text-muted">Open a module to see what people can do in it.</p>
          <ul className="mt-6 grid items-start gap-4 lg:grid-cols-2">
            {modules.map((m, i) => (
              <li key={m.title} className={card}>
                <details className="group/item" open={i < 2}>
                  <summary className="flex cursor-pointer list-none items-start gap-4 rounded-3xl p-5 focus-visible:outline-brand! sm:p-6 [&::-webkit-details-marker]:hidden">
                    <span aria-hidden className="text-brand-gradient w-9 shrink-0 font-display text-[28px] leading-none font-bold">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-heading text-lg leading-[1.3] font-bold text-ink">{m.title}</span>
                      <span className="mt-1 block text-[15px] leading-[1.5] text-muted">{m.line}</span>
                    </span>
                    <Plus />
                  </summary>
                  <div className="px-5 pb-6 sm:pr-8 sm:pl-[76px]">
                    <ul className="flex flex-col gap-2">
                      {m.points.map((p) => (
                        <Check key={p}>{p}</Check>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm leading-[1.5] font-semibold text-ink">
                      Used by: <span className="text-brand">{m.users.join(", ")}</span>
                    </p>
                  </div>
                </details>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid items-start gap-5 md:grid-cols-3">
            {screens.map((s) => (
              <li key={s.src}>
                <figure>
                  <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 768px) 430px, 100vw" className="h-auto w-full rounded-2xl border border-line shadow-[0_18px_40px_-20px_rgba(11,21,48,0.4)]" />
                  <figcaption className="mt-3 text-[13px] leading-[1.5] text-muted">{s.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="buyers-title" className="relative isolate overflow-hidden bg-navy py-8 lg:py-12">
        <Image src="/assets/sections/about-backdrop.svg" alt="" fill unoptimized className="-z-10 object-cover" />
        <div className="container-site">
          <SplitHeading id="buyers-title" first="What it means" second="for you" tone="dark" />
          <ul className="reveal mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-6">
            {buyers.map((b, i) => (
              <li key={b.who} className={`rounded-3xl border-[1.5px] border-navy-line bg-navy-deep p-6 sm:p-7 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} sm:max-lg:last:col-span-2 ${hoverLiftDark}`}>
                <h3 className="text-[15px] leading-[normal] font-semibold text-cyan">{b.who}</h3>
                <p className="mt-3 font-heading text-lg leading-[1.5] font-semibold text-white">{b.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="reports-title" className="bg-white py-8 lg:py-12">
        <div className="container-site">
          <SplitHeading id="reports-title" first="Reports" second="and exports" />
          <div className={`mt-6 overflow-hidden lg:mt-8 ${card}`}>
            <table role="table" className="w-full text-left text-[15px] leading-[1.5]">
              <thead role="rowgroup" className="bg-ink text-white max-sm:sr-only">
                <tr role="row">
                  <th role="columnheader" scope="col" className="px-6 py-4 font-semibold">Report</th>
                  <th role="columnheader" scope="col" className="px-6 py-4 font-semibold">What it shows</th>
                  <th role="columnheader" scope="col" className="px-6 py-4 font-semibold">Formats</th>
                </tr>
              </thead>
              <tbody role="rowgroup">
                {reports.map((r) => (
                  <tr key={r.name} role="row" className="border-line not-first:border-t max-sm:block max-sm:p-5">
                    <th role="rowheader" scope="row" className="font-semibold text-ink max-sm:block sm:px-6 sm:py-4">{r.name}</th>
                    <td role="cell" className="text-muted max-sm:mt-1 max-sm:block sm:px-6 sm:py-4">{r.shows}</td>
                    <td role="cell" className="font-semibold text-brand max-sm:mt-1 max-sm:block sm:px-6 sm:py-4"><span aria-hidden className="font-medium text-muted sm:hidden">Formats: </span>{r.formats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="bg-surface py-8 lg:py-12">
        <div className="container-site">
          <SplitHeading id="faq-title" first="Questions" second="you may have" />
          <ul className="mt-6 grid items-start gap-4 lg:mt-8 lg:grid-cols-2">
            {faqs.map((f) => (
              <li key={f.q} className={card}>
                <details className="group/item">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl p-5 font-heading text-[17px] leading-[1.4] font-semibold text-ink focus-visible:outline-brand! [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus />
                  </summary>
                  <p className="px-5 pb-5 font-body text-base leading-[26px] text-muted">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FooterSpacer />
    </>
  );
}

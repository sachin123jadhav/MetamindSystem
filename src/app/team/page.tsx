import { PageHero } from "@/components/page-hero";
import { FooterSpacer, hoverLiftLight } from "@/components/ui";
import { pageMetadata, teamPage } from "@/content/pages";

export const metadata = pageMetadata(teamPage);

const people: { name: string; role: string; bio?: string }[] = [...teamPage.founders, ...teamPage.members];
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("");

export default function TeamPage() {
  return (
    <>
      <PageHero name="Team" title={teamPage.title} body={teamPage.body} />
      <section aria-label="Team members" className="bg-surface py-16 lg:py-24">
        <ul className="container-site grid gap-6 md:grid-cols-2">
          {people.map((p) => (
            <li key={p.name} className={`flex flex-col gap-5 rounded-[28px] border-[1.5px] border-line bg-white p-7 shadow-[0_14px_36px_rgba(11,21,48,0.06)] sm:flex-row sm:gap-6 sm:p-8 ${p.bio ? "" : "sm:items-center"} ${hoverLiftLight}`}>
              <span aria-hidden className="bg-brand-gradient flex size-[72px] shrink-0 items-center justify-center rounded-full font-heading text-xl font-bold text-white">
                {initials(p.name)}
              </span>
              <div>
                <h2 className="font-heading text-2xl leading-[1.25] font-bold text-ink">{p.name}</h2>
                <p className="mt-1 text-[15px] leading-[1.4] font-semibold text-brand">{p.role}</p>
                {p.bio && <p className="mt-3 font-body text-base leading-[26px] text-muted">{p.bio}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <FooterSpacer />
    </>
  );
}

import { aboutPage } from "@/content/pages";
import { contact } from "@/content/site";
import { Icon, SplitHeading } from "./ui";

const arc = "M20 120C130 10 270 10 380 120";

/** The two offices, joined by an arc with a light running from one to the other. */
export function OfficeLink() {
  const { title } = aboutPage.offices;
  return (
    <section aria-labelledby="offices-title" className="bg-surface py-8 lg:py-12">
      <div className="container-site">
        <SplitHeading id="offices-title" first={title[0]} second={title[1]} />
        <div className="reveal relative isolate mt-6 overflow-hidden rounded-[32px] bg-navy p-7 sm:p-10 lg:mt-8">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(36%_80%_at_8%_100%,rgba(46,75,255,0.5),transparent),radial-gradient(36%_80%_at_92%_0%,rgba(124,92,255,0.45),transparent)]" />
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)_minmax(0,1fr)] lg:gap-10">
            <Office icon="contact-usa" label="USA office" address={contact.usa} />
            <svg aria-hidden viewBox="0 0 400 140" fill="none" className="mx-auto w-full max-w-[360px] max-lg:hidden">
              <defs>
                <linearGradient id="office-arc" x1="20" x2="380" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#46d3ff" />
                  <stop offset="1" stopColor="#7c5cff" />
                </linearGradient>
              </defs>
              <path d={arc} stroke="url(#office-arc)" strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" strokeOpacity="0.7" />
              <path d={arc} pathLength="100" stroke="url(#office-arc)" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 92" className="customer-link" />
              {[20, 380].map((x) => (
                <g key={x} className={x === 20 ? "text-cyan" : "text-violet"}>
                  <circle cx={x} cy="120" r="14" fill="currentColor" fillOpacity="0.25" />
                  <circle cx={x} cy="120" r="6" fill="currentColor" />
                </g>
              ))}
            </svg>
            <Office icon="contact-india" label="India office" address={contact.india} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Office({ icon, label, address }: { icon: string; label: string; address: string }) {
  return (
    <div className="flex items-start gap-4">
      <Icon name={icon} size={48} />
      <div className="min-w-0">
        <h3 className="font-heading text-xl leading-[1.3] font-bold text-white">{label}</h3>
        <p className="mt-1.5 font-body text-base leading-[26px] text-on-dark-soft">{address}</p>
      </div>
    </div>
  );
}

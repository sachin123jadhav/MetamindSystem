import Image from "next/image";
import { customers } from "@/content/site";
import { SplitHeading } from "./ui";

/** Passes through the centre of each of the six logos: odd ones sit high, even ones low. */
const wave =
  "M0 50C20 30 30 30 50 30C100 30 100 70 150 70C200 70 200 30 250 30C300 30 300 70 350 70C400 70 400 30 450 30C500 30 500 70 550 70C570 70 580 70 600 50";

/** "Some of our Happy Customers and Associations": the logos as linked medallions. */
export function Customers() {
  return (
    <section id="customers" aria-labelledby="customers-title" className="relative isolate overflow-hidden bg-surface py-8 lg:py-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(38%_48%_at_18%_48%,rgba(70,211,255,0.22),transparent),radial-gradient(40%_48%_at_82%_48%,rgba(124,92,255,0.22),transparent)]" />
      <div className="container-site">
        <div className="reveal mx-auto max-w-[820px] text-center">
          <SplitHeading id="customers-title" first={customers.title[0]} second={customers.title[1]} />
          <p className="mx-auto mt-4 max-w-[720px] font-body text-[17px] leading-7 text-balance text-muted">{customers.body}</p>
        </div>
        <div className="reveal relative mt-8 lg:mt-10">
          {/* 34px puts the wave's crests (30 of 100) on the 128px medallions' centres. */}
          <svg aria-hidden viewBox="0 0 600 100" preserveAspectRatio="none" fill="none" className="absolute inset-x-0 top-[34px] hidden h-[100px] w-full xl:block">
            <defs>
              <linearGradient id="customer-wave" x1="0" x2="600" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#46d3ff" stopOpacity="0" />
                <stop offset="0.15" stopColor="#46d3ff" />
                <stop offset="0.5" stopColor="#2e4bff" />
                <stop offset="0.85" stopColor="#7c5cff" />
                <stop offset="1" stopColor="#7c5cff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={wave} stroke="url(#customer-wave)" strokeWidth="2" strokeOpacity="0.35" vectorEffect="non-scaling-stroke" />
            <path d={wave} pathLength="100" stroke="url(#customer-wave)" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 94" className="customer-link" />
          </svg>
          <ul className="relative grid grid-cols-3 gap-x-2 gap-y-6 sm:gap-x-5 xl:grid-cols-6">
            {customers.list.map((c) => (
              <li key={c.name} className="group/customer flex flex-col items-center text-center xl:even:mt-10">
                <span className="island-ring relative isolate size-[88px] rounded-full p-[3px] transition-[scale] duration-300 group-hover/customer:scale-108 before:transition-opacity before:duration-300 group-hover/customer:before:opacity-70! sm:size-32">
                  <span className="flex size-full items-center justify-center overflow-hidden rounded-full border-[3px] border-white" style={{ backgroundColor: c.fill }}>
                    {/* The name is written below, so the logo needs no alt text. */}
                    <Image src={c.logo} alt="" width={128} height={128} className="size-full object-contain" style={{ scale: c.scale }} />
                  </span>
                </span>
                <span className="mt-4 max-w-[190px] font-heading text-[13px] leading-[1.35] font-semibold text-balance text-ink sm:text-base">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

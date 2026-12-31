import Image from "next/image";
import { board, teamPage } from "@/content/pages";
import { initials } from "@/lib/initials";

/** Centre of each person in the square, in percent: directors on the inner ring, the expert team on the outer one. */
const inner = [[27, 27], [73, 73]];
const outer = [[77, 14], [96, 63], [23, 86], [4, 37]];

/** Decorative: the people listed further down the page, arranged around the logo. Anyone beyond the listed positions is left out. */
export function TeamOrbit() {
  return (
    <div aria-hidden className="relative mx-auto hidden aspect-square w-full max-w-[380px] lg:block">
      <span className="absolute inset-[15%] rounded-full bg-brand/30 blur-3xl" />
      <span className="absolute inset-0 rounded-full border border-navy-line" />
      <span className="absolute inset-0 animate-[spin_30s_linear_infinite] rounded-full">
        <span className="absolute top-1/2 -left-1.5 size-3 rounded-full bg-cyan shadow-[0_0_14px_var(--color-cyan)]" />
      </span>
      <span className="absolute inset-[26%] animate-[spin_22s_linear_infinite_reverse] rounded-full border border-dashed border-violet/60" />
      <span className="absolute inset-[34%] flex items-center justify-center rounded-full bg-white shadow-[0_0_50px_rgba(70,211,255,0.35)]">
        <Image src="/assets/brand/logo-print.svg" alt="" width={210} height={60} unoptimized className="h-auto w-[78%]" />
      </span>
      {board.people.slice(0, inner.length).map((p, i) => (
        <Node key={p.name} at={inner[i]} delay={i}>
          <span className="island-ring animate-none! relative isolate block size-[84px] rounded-full p-[3px]">
            <Image src={p.photo} alt="" width={84} height={84} className="size-full rounded-full object-cover object-top" />
          </span>
        </Node>
      ))}
      {teamPage.members.list.slice(0, outer.length).map((p, i) => (
        <Node key={p.name} at={outer[i]} delay={i + 2}>
          <span className="flex size-[60px] items-center justify-center rounded-full border-2 border-white/25 bg-navy-deep font-heading text-base font-bold text-white shadow-[0_10px_30px_rgba(46,75,255,0.45)]">{initials(p.name)}</span>
        </Node>
      ))}
    </div>
  );
}

function Node({ at, delay, children }: { at: number[]; delay: number; children: React.ReactNode }) {
  return (
    <span className="absolute -translate-1/2" style={{ left: `${at[0]}%`, top: `${at[1]}%` }}>
      <span className="hero-float block" style={{ "--float-delay": `${delay * -1.3}s` } as React.CSSProperties}>
        {children}
      </span>
    </span>
  );
}

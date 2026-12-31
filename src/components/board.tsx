import Image from "next/image";
import { board } from "@/content/pages";
import { ArrowPill, SplitHeading } from "./ui";

/** "Board of Directors", shared by the About and Team pages. `action` is an optional link beside the heading. */
export function Board({ action }: { action?: { label: string; href: string } }) {
  return (
    <section aria-labelledby="board-title" className="relative isolate overflow-hidden bg-white py-8 lg:py-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(34%_60%_at_12%_60%,rgba(70,211,255,0.14),transparent),radial-gradient(38%_60%_at_88%_50%,rgba(124,92,255,0.14),transparent)]" />
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SplitHeading id="board-title" first={board.title[0]} second={board.title[1]} />
          {action && (
            <ArrowPill href={action.href} className="text-[15px]">
              {action.label}
            </ArrowPill>
          )}
        </div>
        <ul className="reveal mt-6 grid gap-5 md:grid-cols-2 lg:mt-8">
          {board.people.map((p) => (
            <li
              key={p.name}
              className="group/person relative isolate flex overflow-hidden rounded-[28px] bg-navy shadow-[0_24px_48px_-20px_rgba(11,21,48,0.45)] transition-[translate,box-shadow] duration-300 [will-change:translate] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgba(46,75,255,0.6)] motion-reduce:hover:translate-y-0"
            >
              <span aria-hidden className="absolute -right-16 -bottom-24 -z-10 size-72 rounded-full bg-brand/45 blur-[70px]" />
              <span aria-hidden className="absolute -top-24 right-24 -z-10 size-56 rounded-full bg-violet/35 blur-[70px]" />
              <div className="relative aspect-[5/6] w-[42%] shrink-0 overflow-hidden bg-surface sm:aspect-square sm:w-[44%]">
                <Image
                  src={p.photo}
                  alt={p.name}
                  fill
                  sizes="(min-width: 768px) 300px, 45vw"
                  className="object-cover object-top transition-[scale] duration-700 group-hover/person:scale-105 motion-reduce:transition-none motion-reduce:group-hover/person:scale-100"
                />
              </div>
              <span aria-hidden className="w-1 shrink-0 bg-[linear-gradient(180deg,var(--color-cyan),var(--color-brand),var(--color-violet))]" />
              <div className="flex min-w-0 flex-col justify-center p-4 sm:p-7">
                <h3 className="font-heading text-lg leading-[1.25] font-bold text-white sm:text-2xl xl:text-[28px]">{p.name}</h3>
                <p className="mt-2 text-sm leading-[1.4] font-semibold text-cyan sm:text-base">{p.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

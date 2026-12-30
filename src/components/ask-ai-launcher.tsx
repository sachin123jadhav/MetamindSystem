import Link from "next/link";
import { routes } from "@/content/site";
import { Icon } from "./ui";

/**
 * Visual of the Figma "Ask AI (fixed)" control. There is no approved chatbot API, so this is
 * draft-preview only and simply links to the contact form; it never pretends to answer questions.
 */
export function AskAiLauncher() {
  return (
    <div className="fixed right-4 bottom-4 z-40 hidden flex-col items-end gap-3.5 sm:flex lg:right-8 lg:bottom-5">
      <p className="w-[262px] rounded-[16px_16px_4px_16px] bg-white px-4 py-3 shadow-[0_10px_30px_-6px_rgba(11,21,48,0.25)]">
        <span className="flex items-center gap-1.5 text-xs leading-[normal] font-semibold text-ink">
          <span aria-hidden className="size-2 rounded-full bg-mint" />
          Metamind AI Lab · Preview
        </span>
        <span className="mt-1 block text-[13.5px] leading-5 text-muted">Draft design only — questions go to our team via the contact form.</span>
      </p>
      <Link
        href={routes.contact}
        className="flex items-center gap-2.5 rounded-[40px] border-[1.5px] border-transparent py-2 pr-[22px] pl-2 shadow-[0_14px_36px_-4px_rgba(46,75,255,0.55)] [background:linear-gradient(#0b1530,#0b1530)_padding-box,linear-gradient(90deg,rgba(70,211,255,0.9),rgba(124,92,255,0.9))_border-box]"
      >
        <Icon name="ask-ai-orb" size={56} />
        <span>
          <span className="block text-[17px] leading-[normal] font-semibold text-white">Ask AI</span>
          <span className="block text-xs leading-[normal] text-white/65">Metamind Systems assistant</span>
        </span>
      </Link>
    </div>
  );
}

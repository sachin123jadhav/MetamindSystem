"use client";

import { useEffect, useState } from "react";

/**
 * Fixed button that returns to the top; appears after 300px of scrolling, so short pages get it too.
 * `raised` lifts it above the draft-only Ask AI launcher, which uses the same corner from sm up.
 */
export function BackToTop({ raised = false }: { raised?: boolean }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 300);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
    };
  }, []);

  const goToTop = () => {
    // No `behavior`: globals.css scrolls smoothly, or jumps for prefers-reduced-motion.
    window.scrollTo({ top: 0 });
    // The button hides at the top, so hand keyboard focus to the header's first link.
    document.querySelector<HTMLElement>(".site-header a")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={goToTop}
      aria-label="Back to top"
      title="Back to top"
      className={`fixed right-4 bottom-4 z-40 flex size-12 items-center justify-center rounded-full border border-white/25 bg-linear-to-br from-brand to-violet text-white shadow-[0_10px_28px_-4px_rgba(46,75,255,0.55)] transition-[opacity,translate,visibility] duration-300 hover:-translate-y-0.5 focus-visible:shadow-[0_0_0_3px_#060a22] motion-reduce:transition-none lg:right-8 ${
        raised ? "sm:bottom-[200px]" : ""
      } ${visible ? "visible opacity-100" : "invisible translate-y-3 opacity-0"}`}
    >
      <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" />
      </svg>
    </button>
  );
}

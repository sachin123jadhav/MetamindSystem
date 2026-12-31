"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** A button that opens a YouTube video in a popup. Nothing is loaded from YouTube until it is opened. */
export function VideoPopup({ id, title, credit, label, className, children }: { id: string; title: string; credit: string; label: string; className?: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    // showModal() traps focus and returns it to the button. Esc closes it too, unless focus is inside the YouTube player.
    el.showModal();
    const root = document.documentElement;
    const { overflow, scrollbarGutter } = root.style;
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
      // With cacheComponents, Next hides a page you leave instead of unmounting it: close, or the video keeps playing and blocks the next page.
      el.close();
      setOpen(false);
    };
  }, [open]);

  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-label={label} onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => (e.target as Element).closest("[data-keep-open]") || close()}
        className="m-auto w-[min(1100px,100vw-32px,(100dvh-150px)*16/9)] max-w-none overflow-visible bg-transparent text-white backdrop:bg-navy/85 backdrop:backdrop-blur-md open:animate-rise motion-reduce:open:animate-none"
      >
        {open && (
          <>
            <div className="flex justify-end pb-3">
              <button type="button" aria-label="Close video" className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 transition-colors hover:bg-white/25">
                <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <div data-keep-open className="aspect-video overflow-hidden rounded-2xl bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.15),0_40px_100px_-20px_rgba(46,75,255,0.6)] sm:rounded-3xl">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                className="size-full"
              />
            </div>
            <p className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm leading-[1.5] text-on-dark-soft">
              <span>{credit}</span>
              <a data-keep-open href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline">
                Watch on YouTube<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </>
        )}
      </dialog>
    </>
  );
}

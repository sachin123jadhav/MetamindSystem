"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Figma "AI Hero Video – vector + Healthcare AI (GIF loop)": the 10 s, 150-frame GIF from the file,
 * re-encoded to VP9 WebM (1.5 MB instead of 5.4 MB). The static first frame (rendered by the parent
 * as a normal image) stays underneath, so the hero looks identical before the video plays, on
 * mobile, with reduced motion or data saver, and in browsers that can't play WebM.
 */
export function HeroMedia() {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const update = () => {
      const on = desktop.matches && !reduce.matches && !saveData;
      setEnabled(on);
      if (!on) setPlaying(false); // fade in again from the poster when re-enabled
    };
    update();
    desktop.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  // Play only while the hero is on screen and the visitor hasn't paused it.
  useEffect(() => {
    const el = video.current;
    if (!enabled || !el) return;
    let visible = true;
    const sync = () => {
      if (visible && !userPaused && !document.hidden) el.play().catch(() => {});
      else el.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [enabled, userPaused]);

  if (!enabled) return null;

  return (
    <>
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 -z-10 size-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
      >
        <source src="/assets/hero/hero-ai-core.webm" type="video/webm" />
      </video>
      {playing && (
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          className="absolute right-[60px] bottom-[84px] z-10 rounded-full border border-white/20 bg-navy/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-navy/90"
        >
          {userPaused ? "Play background" : "Pause background"}
        </button>
      )}
    </>
  );
}

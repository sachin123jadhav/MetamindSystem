"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPaused } from "./ai-motion";

/**
 * Figma "AI Hero Video – vector + Healthcare AI (GIF loop)": the 10 s, 150-frame GIF from the file,
 * re-encoded to VP9 WebM (0.9 MB instead of 5.4 MB, with the baked-in cards removed; the live ones are in hero-cards.tsx). The static first frame (rendered by the parent
 * as a normal image) stays underneath, so the hero looks identical before the video plays, below
 * 1280 px (where the art is dimmed behind the text), with reduced motion or data saver, and in browsers that can't play WebM.
 */
export function HeroMedia() {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const userPaused = useMotionPaused(); // site-wide "Pause animations" toggle

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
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

  // Play only while the hero is on screen and animations aren't paused.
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
        <source src="/assets/hero/hero-ai-core-bg.webm" type="video/webm" />
      </video>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";

/** A video that loads only when played. Large screens get the 1080p file, small ones 720p. */
export function DemoVideo({ large, small, poster, label }: { large: string; small: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  // With cacheComponents, Next hides a page you leave instead of unmounting it: pause, or the sound plays on.
  useLayoutEffect(() => {
    const el = video.current;
    return () => el?.pause();
  }, []);
  return (
    <video ref={video} controls playsInline preload="none" poster={poster} aria-label={label} className="aspect-video w-full rounded-[25px] bg-ink focus-visible:outline-brand!">
      <source src={large} type="video/mp4" media="(min-width: 1024px)" />
      <source src={small} type="video/mp4" />
    </video>
  );
}

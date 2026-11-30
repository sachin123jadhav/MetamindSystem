"use client";

import { useEffect, useRef, useState } from "react";

type State = "rest" | "a" | "b";
/** [size px, rotation deg, opacity] per Figma variant of "Hero Sparkles (hover)". */
type Pose = [number, number, number];
type Sparkle = { x: number; y: number; color: string; rest: Pose; a: Pose; b: Pose };

// Centres (px, relative to the 1040×732 layer at hero x 0, y 100) and poses from Figma
// component set "Hero Sparkles (hover)": State=Default / Hover A / Hover B.
const SPARKLES: Sparkle[] = [
  { x: 150, y: 140, color: "#ffffff", rest: [23, 0, 0.35], a: [51, 45, 1], b: [63.8, 90, 1] },
  { x: 245, y: 300, color: "#46d3ff", rest: [13.8, 0, 0.35], a: [30.6, -45, 1], b: [16.8, -90, 0.5] },
  { x: 95, y: 465, color: "#9d86ff", rest: [18.4, 0, 0.35], a: [40.8, 45, 1], b: [51, 90, 1] },
  { x: 215, y: 612, color: "#ffffff", rest: [10.7, 0, 0.35], a: [23.8, -45, 1], b: [13.1, -90, 0.5] },
  { x: 560, y: 62, color: "#46d3ff", rest: [12.2, 0, 0.35], a: [27.2, 45, 1], b: [34, 90, 1] },
  { x: 905, y: 58, color: "#ffffff", rest: [19.9, 0, 0.35], a: [44.2, -45, 1], b: [24.3, -90, 0.5] },
  { x: 1012, y: 250, color: "#9d86ff", rest: [10.7, 0, 0.35], a: [23.8, 45, 1], b: [29.8, 90, 1] },
  { x: 885, y: 612, color: "#46d3ff", rest: [16.8, 0, 0.35], a: [37.4, -45, 1], b: [20.6, -90, 0.5] },
  { x: 42, y: 255, color: "#ffffff", rest: [9.2, 0, 0.35], a: [20.4, 45, 1], b: [25.5, 90, 1] },
  { x: 300, y: 688, color: "#9d86ff", rest: [9.2, 0, 0.35], a: [20.4, -45, 1], b: [11.2, -90, 0.5] },
  { x: 740, y: 40, color: "#ffffff", rest: [7.7, 0, 0.35], a: [17, 45, 1], b: [21.3, 90, 1] },
  { x: 1000, y: 470, color: "#ffffff", rest: [13.8, 0, 0.35], a: [30.6, -45, 1], b: [16.8, -90, 0.5] },
];

const BASE = 24; // path drawn in a 24×24 box, scaled per pose
const PATH = "M12 0C12.32 7.68 16.32 11.68 24 12C16.32 12.32 12.32 16.32 12 24C11.68 16.32 7.68 12.32 0 12C7.68 11.68 11.68 7.68 12 0Z";
// Figma prototype: Smart Animate 450 ms ease-out-cubic; Hover A ⇄ B after a 0.5 s delay.
const TRANSITION_MS = 450;
const DELAY_MS = 500;

/** Decorative sparkles that come alive while the pointer is over the hero's left area. */
export function HeroSparkles() {
  const layer = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("rest");
  const hovering = state !== "rest";

  // Pointer tracking on the hero section (the layer itself sits behind the copy).
  useEffect(() => {
    const el = layer.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMove = (e: PointerEvent) => {
      if (reduce.matches || e.pointerType === "touch" || document.documentElement.dataset.motion === "paused") return;
      const r = el.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      setState((s) => (inside ? (s === "rest" ? "a" : s) : "rest"));
    };
    const onLeave = () => setState("rest");
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // While hovering, alternate Hover A ⇄ Hover B.
  useEffect(() => {
    if (!hovering) return;
    const t = window.setTimeout(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "paused") return setState("rest");
      setState((s) => (s === "a" ? "b" : s === "b" ? "a" : s));
    }, TRANSITION_MS + DELAY_MS);
    return () => window.clearTimeout(t);
  }, [state, hovering]);

  return (
    <div ref={layer} aria-hidden className="pointer-events-none absolute top-[100px] left-0 -z-10 hidden h-[732px] w-[1040px] lg:block">
      {SPARKLES.map((s, i) => {
        const [size, rot, op] = s[state];
        return (
          <svg
            key={i}
            width={BASE}
            height={BASE}
            viewBox={`0 0 ${BASE} ${BASE}`}
            className="absolute ease-[cubic-bezier(0.33,1,0.68,1)] [transition-property:transform,opacity] motion-reduce:transition-none"
            style={{
              left: s.x - BASE / 2,
              top: s.y - BASE / 2,
              transform: `scale(${size / BASE}) rotate(${rot}deg)`,
              opacity: op,
              transitionDuration: `${TRANSITION_MS}ms`,
            }}
          >
            <path d={PATH} fill={s.color} />
          </svg>
        );
      })}
    </div>
  );
}

"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/**
 * AI-themed motion layers. All are decorative (aria-hidden) and stand still for
 * prefers-reduced-motion. The site-wide "Pause animations" toggle (WCAG 2.2.2) sets
 * <html data-motion="paused">: CSS animations pause via globals.css, and the JS/SMIL
 * layers below read it through useMotionPaused(). The canvas and SVG flow also pause off-screen.
 */

const listeners = new Set<() => void>();
const isPaused = () => document.documentElement.dataset.motion === "paused";
export function setMotionPaused(paused: boolean) {
  document.documentElement.dataset.motion = paused ? "paused" : "running";
  try {
    localStorage.setItem("metamind-motion", paused ? "paused" : "running");
  } catch {}
  listeners.forEach((l) => l());
}
export function useMotionPaused() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    isPaused,
    () => false,
  );
}

/** Fixed control that pauses or resumes every decorative animation on the page. */
export function MotionToggle() {
  const paused = useMotionPaused();
  useEffect(() => {
    try {
      if (localStorage.getItem("metamind-motion") === "paused") setMotionPaused(true);
    } catch {}
  }, []);
  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full border border-white/20 bg-navy/80 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(4,7,26,0.35)] backdrop-blur-md transition-colors hover:bg-navy motion-reduce:hidden"
    >
      <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
        {paused ? <path d="M3 1.5v9l7.5-4.5z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
      </svg>
      {paused ? "Play animations" : "Pause animations"}
    </button>
  );
}

/** Figma "AI / Live pulse (loop)": solid dot with an expanding, fading ring. */
export function LivePulse({ color = "#34e3b0", size = 8, className = "" }: { color?: string; size?: number; className?: string }) {
  return (
    <span aria-hidden className={`relative inline-flex shrink-0 ${className}`} style={{ width: size, height: size }}>
      <span className="absolute inset-0 animate-live-pulse rounded-full motion-reduce:hidden" style={{ background: color }} />
      <span className="relative size-full rounded-full" style={{ background: color }} />
    </span>
  );
}

/**
 * Slowly drifting "neural network": nodes joined by faint links when close.
 * Used behind the dark sections so the AI theme reads at a glance.
 */
export function NeuralField({ density = 0.000045, className = "" }: { density?: number; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const paused = useMotionPaused();
  const pausedRef = useRef(paused);
  const syncRef = useRef<() => void>(() => {});
  useEffect(() => {
    pausedRef.current = paused;
    syncRef.current();
  }, [paused]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    // Desktop only, and not on data saver: it is a faint decorative layer.
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (saveData || !window.matchMedia("(min-width: 1024px)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const colors = ["70,211,255", "124,92,255", "111,139,255"];
    type Node = { x: number; y: number; vx: number; vy: number; r: number; c: string };
    let nodes: Node[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;

    const resize = () => {
      const dpr = 1; // faint layer: 1× backing store keeps memory and per-frame cost low
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(18, Math.min(90, Math.round(w * h * density)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: 1 + Math.random() * 1.4,
        c: colors[i % colors.length],
      }));
      draw();
    };

    const link = 150;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            ctx.strokeStyle = `rgba(${a.c},${0.22 * (1 - d / link)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${n.c},0.75)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = w + 10;
        else if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10;
        else if (n.y > h + 10) n.y = -10;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(raf);
      if (visible && !reduce.matches && !document.hidden && !pausedRef.current) raf = requestAnimationFrame(tick);
    };
    syncRef.current = sync;

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, [density]);

  return <canvas ref={canvas} aria-hidden className={`pointer-events-none absolute inset-0 -z-10 size-full ${className}`} />;
}

/**
 * Overlay for model-router.svg (710×787 incl. 40 px padding; Figma panel coordinates + 40).
 * A data packet flows from the incoming task through the router into the selected tier,
 * which lights up on arrival; the Live chip and the current delivery stage pulse.
 */
export function ModelRouterFlow() {
  const svg = useRef<SVGSVGElement>(null);
  const paused = useMotionPaused();
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    let visible = true;
    const sync = () => (visible && !paused ? el.unpauseAnimations() : el.pauseAnimations());
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    sync();
    return () => io.disconnect();
  }, [paused]);
  return (
    <svg ref={svg} aria-hidden viewBox="0 0 710 787" className="pointer-events-none absolute inset-0 size-full motion-reduce:hidden">
      <defs>
        <filter id="mr-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="mr-sweep" x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="mr-track">
          <rect x="98" y="598" width="378" height="4" rx="2" />
        </clipPath>
      </defs>

      {/* Packet: task → router (pause) → selected tier, every 3 s */}
      <circle r="4.5" fill="#46d3ff" filter="url(#mr-glow)">
        <animateMotion dur="3s" repeatCount="indefinite" path="M350 204 L350 262 L350 262 L350 340" keyPoints="0;0.42;0.42;1;1" keyTimes="0;0.3;0.55;0.8;1" calcMode="linear" />
        <animate attributeName="opacity" dur="3s" repeatCount="indefinite" values="0;1;1;0;0;1;1;0" keyTimes="0;0.05;0.27;0.32;0.53;0.58;0.78;1" />
      </circle>
      {/* Router chip glows while the packet is "routed" */}
      <rect x="318" y="230" width="64" height="64" rx="18" fill="none" stroke="#a9b8ff" strokeWidth="2" filter="url(#mr-glow)">
        <animate attributeName="opacity" dur="3s" repeatCount="indefinite" values="0;0;0.9;0.9;0" keyTimes="0;0.28;0.34;0.52;0.6" />
      </rect>
      {/* Selected tier lights up on arrival */}
      <rect x="262" y="340" width="176" height="150" rx="18" fill="#46d3ff" fillOpacity="0" stroke="#46d3ff" strokeWidth="2" filter="url(#mr-glow)">
        <animate attributeName="stroke-opacity" dur="3s" repeatCount="indefinite" values="0;0;1;0" keyTimes="0;0.78;0.84;1" />
        <animate attributeName="fill-opacity" dur="3s" repeatCount="indefinite" values="0;0;0.08;0" keyTimes="0;0.78;0.84;1" />
      </rect>
      {/* Live chip dot pulse */}
      <circle cx="572" cy="83" r="4" fill="#34e3b0" className="origin-center animate-live-pulse [transform-box:fill-box]" />
      {/* Current delivery stage ("Evidence") pulse + light sweep along the completed track */}
      <circle cx="476" cy="600" r="13" fill="none" stroke="#46d3ff" strokeWidth="2" className="origin-center animate-live-pulse [transform-box:fill-box]" />
      <g clipPath="url(#mr-track)">
        <rect x="-40" y="598" width="80" height="4" fill="url(#mr-sweep)">
          <animate attributeName="x" dur="2.6s" repeatCount="indefinite" values="58;476" />
        </rect>
      </g>
    </svg>
  );
}

/** Pulse over the "● Live" dot inside vitals-preview.svg (214×130). */
export function VitalsLiveOverlay() {
  return (
    <svg aria-hidden viewBox="0 0 214 130" className="pointer-events-none absolute inset-0 size-full motion-reduce:hidden">
      <circle cx="161.5" cy="20" r="2.6" fill="#34e3b0" className="origin-center animate-live-pulse [transform-box:fill-box]" />
    </svg>
  );
}

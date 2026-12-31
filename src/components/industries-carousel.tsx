"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { industries, routes } from "@/content/site";
import { useMotionPaused } from "./ai-motion";
import { ArrowPill, Icon } from "./ui";

const AUTO_EVERY_MS = 4000;
/** Rest after the visitor scrolls, swipes or uses the arrows. */
const AUTO_REST_MS = 8000;

const pad = (n: number) => String(n).padStart(2, "0");

/** Drawn in CSS, not exported SVGs: an <img> clips the ring and drop shadow to its square box. */
function CarouselArrow({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  const next = dir === "next";
  const tone = disabled
    ? "cursor-default border-ink/12 text-ink/35"
    : `cursor-pointer active:scale-95 hover:border-transparent hover:text-white hover:shadow-[0_14px_28px_-10px_rgba(46,75,255,0.6)] ${
        next ? "border-ink bg-ink text-white shadow-[0_12px_24px_-10px_rgba(11,21,48,0.5)]" : "border-ink/15 bg-white text-ink shadow-[0_8px_20px_-12px_rgba(11,21,48,0.35)]"
      }`;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-disabled={disabled}
      aria-controls="industries-track"
      aria-label={next ? "Next industries" : "Previous industries"}
      className={`group/arrow relative isolate flex size-[52px] items-center justify-center rounded-full border-[1.5px] transition-[color,background-color,border-color,box-shadow,scale] duration-300 focus-visible:outline-brand! motion-reduce:transition-none sm:size-[60px] ${tone}`}
    >
      <span
        aria-hidden
        className={`bg-brand-gradient absolute -inset-[1.5px] -z-10 rounded-full opacity-0 transition-opacity duration-300 motion-reduce:transition-none ${disabled ? "" : "group-hover/arrow:opacity-100"}`}
      />
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`size-6 transition-[translate] duration-300 motion-reduce:transition-none ${disabled ? "" : next ? "group-hover/arrow:translate-x-1" : "group-hover/arrow:-translate-x-1"}`}
      >
        <path d={next ? "M4 12h16M13 5l7 7-7 7" : "M20 12H4M11 5l-7 7 7 7"} />
      </svg>
    </button>
  );
}

export function IndustriesCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ index: 0, thumb: 1 / 3, offset: 0, atStart: true, atEnd: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const step = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 392;
    const thumb = Math.min(1, el.clientWidth / el.scrollWidth);
    setState({
      index: Math.min(industries.length - 1, Math.round(el.scrollLeft / (step + 24))),
      thumb,
      offset: max > 0 ? (el.scrollLeft / max) * (1 - thumb) : 0,
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft >= max - 2,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const anim = useRef(0);
  const lastTouched = useRef(-Infinity);
  const gliding = useRef<"auto" | "user" | null>(null);
  useEffect(() => {
    const el = track.current;
    return () => {
      cancelAnimationFrame(anim.current);
      gliding.current = null;
      if (el) el.style.scrollSnapType = "";
    };
  }, []);
  const stopTween = () => {
    lastTouched.current = performance.now();
    cancelAnimationFrame(anim.current);
    gliding.current = null;
    if (track.current) track.current.style.scrollSnapType = "";
  };
  // Only a sideways swipe takes over: stopping for a vertical one would make the cards jump as the page scrolls.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchEnd = () => {
    touch.current = null;
    lastTouched.current = performance.now();
  };
  const stepOf = (el: HTMLElement) => ((el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 392) + 24;
  const glideTo = useCallback((left: number, ms: number, by: "auto" | "user") => {
    const el = track.current;
    if (!el) return;
    const from = el.scrollLeft;
    const to = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, left));
    cancelAnimationFrame(anim.current);
    gliding.current = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.scrollLeft = to;
      return;
    }
    gliding.current = by;
    el.style.scrollSnapType = "none";
    const start = performance.now();
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      el.scrollLeft = from + (to - from) * ease(t);
      if (t < 1) anim.current = requestAnimationFrame(frame);
      else {
        gliding.current = null;
        el.style.scrollSnapType = "";
      }
    };
    anim.current = requestAnimationFrame(frame);
  }, []);

  // Figma: Prev/Next "Scroll to" a page of cards (01 → 04), 500 ms ease-in-out-cubic.
  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    lastTouched.current = performance.now();
    if (!el || (dir === 1 ? state.atEnd : state.atStart)) return;
    const step = stepOf(el);
    const padRight = parseFloat(getComputedStyle(el).paddingRight) || 0;
    const perPage = Math.max(1, Math.floor((el.clientWidth - padRight + 24) / step));
    glideTo(Math.round(el.scrollLeft / step + dir * perPage) * step, 500, "user");
  };

  // Auto-scroll: one card at a time, then back to the first. It waits while the visitor is
  // hovering, tabbing through or has just used the carousel, and obeys "Pause animations".
  const paused = useMotionPaused();
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // The page stays mounted, hidden, after a card is followed: without this it could come back still on hold.
  useLayoutEffect(
    () => () => {
      setHovered(false);
      setFocused(false);
    },
    [],
  );
  useEffect(() => {
    if (hovered || focused || paused) {
      const el = track.current;
      // A card focused mid-move must end up in view, wherever the move had got to.
      const card = document.activeElement?.closest("li");
      if (el && focused && gliding.current === "auto" && card && el.contains(card)) {
        cancelAnimationFrame(anim.current);
        gliding.current = null;
        el.style.scrollSnapType = "";
        card.scrollIntoView({ block: "nearest", inline: "nearest" });
        return;
      }
      // Caught mid-move: settle quickly on the nearest card.
      if (el && gliding.current === "auto") glideTo(Math.round(el.scrollLeft / stepOf(el)) * stepOf(el), 200, "user");
      return;
    }
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      const el = track.current;
      if (!el || document.hidden || reduce.matches || touch.current || performance.now() - lastTouched.current < AUTO_REST_MS) return;
      const step = stepOf(el);
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      glideTo(atEnd ? 0 : (Math.round(el.scrollLeft / step) + 1) * step, atEnd ? 1200 : 800, "auto");
    }, AUTO_EVERY_MS);
    return () => clearInterval(timer);
  }, [inView, hovered, focused, paused, glideTo]);
  const hold = {
    onPointerEnter: (e: PointerEvent) => e.pointerType === "mouse" && setHovered(true),
    onPointerLeave: () => setHovered(false),
    // Keyboard focus only: a mouse click on an arrow leaves focus there, which would stop it for good.
    onFocus: (e: FocusEvent) => setFocused(e.target.matches(":focus-visible")),
    onBlur: () => setFocused(false),
  };

  return (
    <section id="industries" aria-labelledby="industries-title" className="overflow-x-clip pb-8 lg:pb-12">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-[30px] bg-white py-1.5 pr-4 pl-2 shadow-[0_4px_16px_-8px_rgba(31,61,242,0.25)]">
              <span aria-hidden className="bg-hero-button size-[18px] rounded-full shadow-[0_0_0_1px_#c9d3ff,inset_0_0_0_5px_#ffffff]" />
              <span className="font-display text-[15px] leading-[normal] font-semibold tracking-[0.03em] text-[#16181d] uppercase">Industries We Serve</span>
            </p>
            <h2 id="industries-title" className="mt-[15px] font-heading text-[36px] leading-[1.12] font-semibold tracking-[-0.5px] text-ink md:text-[46px] xl:text-[58px]">
              <span className="block">Applied AI Built for Every Sector,</span>
              <span className="-mt-1.5 block font-accent font-medium tracking-normal text-indigo italic">Delivered With Evidence</span>
            </h2>
            <p className="mt-7 max-w-[600px] font-body text-[17px] leading-[1.6] text-muted">
              Production AI for the sectors where accuracy, compliance and scale matter most, shaped by domain experts and measured against real outcomes.
            </p>
          </div>
          <div className="flex gap-3.5" {...hold}>
            <CarouselArrow dir="prev" disabled={state.atStart} onClick={() => scrollBy(-1)} />
            <CarouselArrow dir="next" disabled={state.atEnd} onClick={() => scrollBy(1)} />
          </div>
        </div>

        <ul
          id="industries-track"
          ref={track}
          {...hold}
          onScroll={measure}
          onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && stopTween()}
          onKeyDown={(e) => ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) && stopTween()}
          onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
          onTouchMove={(e) => {
            const from = touch.current;
            const t = e.touches[0];
            if (gliding.current && from && Math.abs(t.clientX - from.x) > Math.abs(t.clientY - from.y)) stopTween();
          }}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
          tabIndex={0}
          aria-label="Industries"
          className="mt-8 lg:mt-10 mr-[calc(50%-50vw)] flex snap-x snap-mandatory gap-6 overflow-x-auto pr-6 [scrollbar-width:none] lg:pr-[300px] [&::-webkit-scrollbar]:hidden"
        >
          {industries.map((ind, i) => (
            <li
              key={ind.slug}
              className="group/card relative isolate h-[480px] w-[300px] shrink-0 snap-start overflow-hidden rounded-[28px] bg-ink sm:w-[392px]"
            >
              {/* Hover (Figma "Industry card" State=Hover, 350 ms ease-out-cubic): image zoom, content lift, HUD lock-on */}
              <Image
                src={`/assets/industries/${ind.slug}.jpg`}
                alt={ind.alt}
                fill
                sizes="392px"
                className="object-cover transition-[scale] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] [will-change:scale] group-hover/card:scale-[1.08]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,34,0.45)_0%,rgba(6,10,34,0.05)_22%,rgba(6,10,34,0.10)_50%,rgba(6,10,34,0.95)_100%)] transition-opacity duration-[350ms] group-hover/card:opacity-90"
              />
              {/* Figma "AI / Scan sweep (loop)" */}
              <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-80 motion-reduce:hidden">
                <div
                  className="absolute inset-x-0 top-0 h-[90px] animate-scan-sweep [--sweep-distance:570px] bg-[linear-gradient(180deg,rgba(70,211,255,0)_0%,rgba(70,211,255,0.14)_80%,rgba(70,211,255,0.5)_98%,rgba(70,211,255,0)_100%)]"
                  style={{ animationDelay: `${(i % 3) * 1.2}s` }}
                >
                  <div className="absolute inset-x-0 bottom-0 h-0.5 bg-cyan/85 shadow-[0_0_8px_#46d3ff]" />
                </div>
              </div>
              {/* Figma "AI / HUD scan frame" lock-on, shown on hover */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-3 scale-[1.06] rounded-[20px] border border-cyan/25 bg-cyan/5 opacity-0 transition-[opacity,scale] duration-[350ms] [will-change:opacity,scale] ease-[cubic-bezier(0.33,1,0.68,1)] group-hover/card:scale-100 group-hover/card:opacity-100"
              >
                {["top-0 left-0 border-t-[2.5px] border-l-[2.5px] rounded-tl-[14px]", "top-0 right-0 border-t-[2.5px] border-r-[2.5px] rounded-tr-[14px]", "bottom-0 left-0 border-b-[2.5px] border-l-[2.5px] rounded-bl-[14px]", "bottom-0 right-0 border-b-[2.5px] border-r-[2.5px] rounded-br-[14px]"].map((c) => (
                  <span key={c} className={`absolute size-6 border-cyan drop-shadow-[0_0_6px_#46d3ff] ${c}`} />
                ))}
                <span className="absolute inset-x-0 top-0 h-0.5 [will-change:transform] group-hover/card:animate-hud-beam bg-cyan/90 shadow-[0_0_10px_#46d3ff] motion-reduce:hidden" />
                <span className="absolute top-[60px] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-cyan/70 bg-[#06231f]/85 px-3 py-1.5 font-display text-xs font-semibold tracking-[0.12em] text-cyan">
                  <span className="size-[7px] rounded-full bg-cyan shadow-[0_0_6px_#46d3ff]" />
                  AI · ANALYSING
                </span>
              </div>
              <span className="absolute top-6 left-6 rounded-full border border-white/28 bg-[rgba(18,24,56,0.42)] px-3.5 py-[7px] text-[13px] leading-[normal] font-semibold text-white">
                {pad(i + 1)} / {pad(industries.length)}
              </span>
              <span aria-hidden className="absolute top-6 right-6 flex size-14 items-center justify-center rounded-full border border-white/28 bg-[rgba(18,24,56,0.42)]">
                <Image src={`/assets/industries/icon-${ind.slug}.svg`} alt="" width={56} height={56} unoptimized className="max-w-none" />
              </span>
              <div className="absolute inset-x-7 bottom-7 transition-[translate] duration-[350ms] ease-[cubic-bezier(0.33,1,0.68,1)] group-hover/card:-translate-y-1.5">
                <h3 id={`industry-${ind.slug}`} className="font-heading text-[24px] leading-[1.2] font-semibold text-white sm:text-[26px]">{ind.title}</h3>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <p className="max-w-[262px] font-body text-[15px] leading-[22px] text-[#c9d0e8] transition-colors duration-[350ms] group-hover/card:text-white">{ind.body}</p>
                  <span className="relative mb-[-2px] size-[52px] shrink-0">
                    <Icon name="arrow-button-white" size={52} className="absolute inset-0 transition-opacity duration-[350ms] group-hover/card:opacity-0" />
                    <Icon name="arrow-circle-48" size={52} className="absolute inset-0 opacity-0 transition-opacity duration-[350ms] group-hover/card:opacity-100" />
                  </span>
                </div>
              </div>
              {/* Covers the card; the focus ring is drawn inside because the card clips its edges. */}
              <Link href={routes.industry(ind.slug)} draggable={false} aria-labelledby={`industry-${ind.slug}`} className="absolute inset-0 rounded-[inherit] outline-offset-[-8px]!" />
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4" aria-hidden>
            <span className="text-[15px] font-semibold text-ink">{pad(state.index + 1)}</span>
            <span className="relative h-1 w-[200px] overflow-hidden rounded bg-ink/10 sm:w-[280px]">
              <span
                className="bg-brand-gradient absolute inset-y-0 left-0 rounded transition-transform duration-200 [will-change:transform]"
                style={{ width: `${state.thumb * 100}%`, transform: `translateX(${(state.offset / state.thumb) * 100}%)` }}
              />
            </span>
            <span className="text-[15px] font-medium text-subtle">{pad(industries.length)}</span>
          </div>
          <ArrowPill href={routes.industries} arrow="arrow-circle-48" size={48} className="pl-7 text-base shadow-[0_10px_24px_rgba(11,21,48,0.22)]">
            View All Industries
          </ArrowPill>
        </div>
      </div>
    </section>
  );
}

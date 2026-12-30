import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Decorative SVG from /public/assets/icons. Pass `alt` only when the icon carries meaning. */
export function Icon({ name, size, className, alt = "" }: { name: string; size: number | [number, number]; className?: string; alt?: string }) {
  const [w, h] = Array.isArray(size) ? size : [size, size];
  // Fixed-size: max-w-none stops preflight's max-width:100% from collapsing icons inside shrink-to-fit rows.
  return (
    <Image src={`/assets/icons/${name}.svg`} width={w} height={h} alt={alt} aria-hidden={alt ? undefined : true} className={`block max-w-none shrink-0 ${className ?? ""}`} unoptimized />
  );
}

/** Small outlined pill above light-section headings ("Capabilities", "FAQ", …). */
export function SectionChip({ children, surface = false, large = false }: { children: ReactNode; surface?: boolean; large?: boolean }) {
  return (
    <p
      className={`flex w-fit items-center rounded-full border border-brand/20 px-3.5 py-1.5 font-semibold leading-[normal] text-brand ${large ? "text-[13px]" : "text-xs"} ${surface ? "bg-surface" : "bg-white"}`}
    >
      {children}
    </p>
  );
}

/** Cyan rule + uppercase label used on dark sections. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 font-display text-[15px] font-semibold uppercase leading-[normal] tracking-[0.08em] text-cyan">
      <span aria-hidden className="h-0.5 w-[26px] bg-cyan" />
      {children}
    </p>
  );
}

/**
 * Two-line section heading: solid first line + accent second line.
 * Light sections use Playfair italic with the brand gradient; dark sections use Rajdhani with the soft gradient.
 */
export function SplitHeading({
  id,
  first,
  second,
  tone = "light",
  accent = "playfair",
  className = "",
}: {
  id?: string;
  first: string;
  second: string;
  tone?: "light" | "dark";
  accent?: "playfair" | "rajdhani";
  className?: string;
}) {
  return (
    <h2 id={id} className={`font-heading text-[32px] font-bold leading-[1.1] md:text-[42px] xl:text-[48px] ${tone === "dark" ? "text-white" : "text-ink"} ${className}`}>
      <span className="block">{first}</span>
      <span
        className={`block pb-1 ${
          accent === "playfair"
            ? `shimmer font-accent text-[34px] font-medium italic leading-[1.154] md:text-[44px] xl:text-[52px] ${tone === "dark" ? "text-soft-gradient" : "text-brand-gradient"}`
            : "shimmer text-soft-gradient"
        }`}
      >
        {second}
      </span>
    </h2>
  );
}

/** Dark (or white) pill link with a gradient arrow circle on the right. */
export function ArrowPill({
  href,
  children,
  arrow = "arrow-circle-44",
  variant = "dark",
  size = 44,
  className = "",
}: {
  href: string;
  children: ReactNode;
  arrow?: string;
  variant?: "dark" | "light";
  size?: number;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex shrink-0 items-center gap-3.5 rounded-full py-1.5 pr-1.5 pl-[26px] font-semibold leading-[normal] transition-transform duration-200 hover:-translate-y-0.5 ${
        variant === "dark" ? "bg-ink text-white" : "bg-white text-ink"
      } ${className}`}
    >
      {children}
      <Icon name={arrow} size={size} className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Light band the footer's CTA card overlaps by 102px. Goes last on every page. */
export function FooterSpacer({ white = false }: { white?: boolean }) {
  return <div aria-hidden className={`h-[102px] ${white ? "bg-white" : "bg-surface"}`} />;
}

/** Card hover: lift + glow (dark sections use a cyan glow, light sections a brand-blue shadow). */
export const hoverLiftDark =
  "transition-[translate,border-color,background-color,box-shadow] duration-300 [will-change:translate] ease-[cubic-bezier(0.33,1,0.68,1)] hover:-translate-y-1 hover:border-cyan/35 hover:shadow-[0_18px_44px_-18px_rgba(70,211,255,0.5)] motion-reduce:hover:translate-y-0";
export const hoverLiftLight =
  "transition-[translate,box-shadow,border-color] duration-300 [will-change:translate] ease-[cubic-bezier(0.33,1,0.68,1)] hover:-translate-y-1.5 hover:border-brand/25 hover:shadow-[0_24px_48px_-16px_rgba(46,75,255,0.28)] motion-reduce:hover:translate-y-0";

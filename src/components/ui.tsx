import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, HTMLAttributes, ReactNode } from "react";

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
    <h2 id={id} className={`font-heading text-[26px] font-bold leading-[1.1] md:text-[36px] xl:text-[48px] ${tone === "dark" ? "text-white" : "text-ink"} ${className}`}>
      <span className="block">{first}</span>
      <span
        className={`block pb-1 ${
          accent === "playfair"
            ? `shimmer font-accent text-[28px] font-medium italic leading-[1.154] md:text-[38px] xl:text-[52px] ${tone === "dark" ? "text-soft-gradient" : "text-brand-gradient"}`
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

/*
 * Shared building blocks. Use these for new sections and cards, so spacing, corners, shadows and title sizes stay the
 * same on every page. `className` is for layout and padding; it cannot override what a component already sets.
 */

const sectionTone = { white: "bg-white", surface: "bg-surface", navy: "relative isolate overflow-hidden bg-navy" };
const sectionSpace = { both: "py-8 lg:py-12", top: "pt-8 lg:pt-12", bottom: "pb-8 lg:pb-12" };

/** A full-width band of the page. `backdrop`: the faint circles behind dark sections. */
export function Section({ tone = "white", space = "both", backdrop = false, className = "", children, ...rest }: { tone?: keyof typeof sectionTone; space?: keyof typeof sectionSpace; backdrop?: boolean } & ComponentProps<"section">) {
  return (
    <section className={`${sectionTone[tone]} ${sectionSpace[space]} ${className}`} {...rest}>
      {backdrop && <Image src="/assets/sections/about-backdrop.svg" alt="" fill unoptimized className="-z-10 object-cover" />}
      {children}
    </section>
  );
}

const cardTone = { light: "border-line bg-white shadow-[0_14px_36px_rgba(11,21,48,0.06)]", dark: "border-navy-line bg-navy-deep" };

/** Rounded panel. It sets no padding. `lift`: rises and glows on hover, for cards in a grid or cards that are links. */
export function Card({ as: Tag = "div", tone = "light", lift = false, className = "", ...rest }: { as?: "div" | "li" | "article"; tone?: keyof typeof cardTone; lift?: boolean } & HTMLAttributes<HTMLElement>) {
  return <Tag className={`rounded-[28px] border-[1.5px] ${cardTone[tone]} ${lift ? (tone === "dark" ? hoverLiftDark : hoverLiftLight) : ""} ${className}`} {...rest} />;
}

const titleSize = { md: "text-xl leading-[1.3]", lg: "text-xl leading-[1.25] sm:text-2xl", xl: "text-xl leading-[1.25] md:text-[28px]" };

/** Title of a card or panel. */
export function CardTitle({ as: Tag = "h3", size = "md", tone = "light", className = "", ...rest }: { as?: "h2" | "h3" | "h4"; size?: keyof typeof titleSize; tone?: "light" | "dark" } & HTMLAttributes<HTMLHeadingElement>) {
  return <Tag className={`font-heading font-bold ${titleSize[size]} ${tone === "dark" ? "text-white" : "text-ink"} ${className}`} {...rest} />;
}

const tileTone = { brand: "bg-brand-gradient text-white shadow-[0_10px_24px_-6px_rgba(46,75,255,0.5)]", cyan: "bg-cyan/12 text-cyan", glass: "bg-white/15 text-white" };

/** Square tile behind a card's icon. Decorative. */
export function IconTile({ tone = "brand", className = "", children }: { tone?: keyof typeof tileTone; className?: string; children: ReactNode }) {
  return (
    <span aria-hidden className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${tileTone[tone]} ${className}`}>
      {children}
    </span>
  );
}

const tagTone = { outline: "border-brand/20 bg-white text-brand", soft: "border-transparent bg-pill text-brand", cyan: "border-cyan/25 bg-cyan/8 text-cyan", glass: "border-white/16 bg-white/8 text-white" };

/** Small pill for a keyword. A list item unless `as` says otherwise. */
export function Tag({ as: Element = "li", tone = "outline", className = "", children }: { as?: "li" | "span" | "p"; tone?: keyof typeof tagTone; className?: string; children: ReactNode }) {
  return <Element className={`rounded-full border px-3 py-1.5 text-[13px] leading-[normal] font-semibold ${tagTone[tone]} ${className}`}>{children}</Element>;
}

/** Photo in the brand's gradient ring. `className` sets the photo's shape, such as `aspect-[3/2]`. The ring stays still: turning it repaints a photo-sized blur without end. */
export function PhotoFrame({ src, alt, sizes, preload = false, className = "aspect-[3/2]" }: { src: string; alt: string; sizes: string; preload?: boolean; className?: string }) {
  return (
    <div className="island-ring animate-none! relative isolate rounded-[32px] p-[3px]">
      <div className={`group/photo relative overflow-hidden rounded-[29px] bg-ink ${className}`}>
        <Image src={src} alt={alt} fill preload={preload} sizes={sizes} className="object-cover transition-[scale] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/photo:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/photo:scale-100" />
      </div>
    </div>
  );
}

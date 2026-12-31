"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent, type HTMLAttributes, type MouseEvent as ReactMouseEvent } from "react";
import { nav, routes, type NavItem } from "@/content/site";
import { showDraftContent } from "@/lib/flags";
import { Icon } from "./ui";

const items: NavItem[] = showDraftContent ? nav : nav.filter((i) => i.href !== routes.blog);

const activeClass = "bg-brand-gradient font-semibold text-white shadow-[0_6px_18px_rgba(58,75,255,0.45)]";

/** Handlers each nav <li> passes on so the sliding hover pill can follow pointer and keyboard. */
type TrackProps = Pick<HTMLAttributes<HTMLLIElement>, "onMouseEnter" | "onFocus">;

function Dropdown({ item, open, docked, current, onToggle, onClose, track }: { item: NavItem; open: boolean; docked: boolean; current: string; onToggle: () => void; onClose: () => void; track: TrackProps }) {
  const id = useId();
  const active = item.all?.href === current || !!item.children?.some((c) => c.href === current);
  // Long lists open in two columns, so they fit short windows.
  const wide = (item.children?.length ?? 0) > 8;
  return (
    <li className="relative" {...track}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className={`relative flex items-center gap-2 rounded-full whitespace-nowrap tracking-[-0.01em] transition-[color,background-color,box-shadow] duration-200 ${docked ? "h-8 px-3 xl:px-4 pointer-coarse:h-11 text-sm" : "h-10 px-3 text-sm xl:px-5 xl:text-[15px]"} ${
          active ? activeClass : open ? "bg-white font-medium text-ink shadow-[0_2px_8px_rgba(11,21,48,0.08)]" : "font-medium text-header-text hover:text-ink"
        }`}
      >
        {item.label}
        <Icon name={active ? "nav-chevron" : "nav-chevron-dark"} size={[8, 4]} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        id={id}
        hidden={!open}
        className={`${docked ? "top-[calc(100%+18px)]" : "top-[calc(100%+26px)]"} ${wide ? "grid w-[540px] grid-cols-2" : "w-max min-w-60"} absolute left-1/2 -translate-x-1/2 animate-dropdown-in rounded-2xl border border-ink/8 bg-white p-2 shadow-[0_24px_60px_rgba(11,21,48,0.18)]`}
      >
        {item.children?.map((c) => (
          <li key={c.label}>
            <Link
              href={c.href}
              onClick={onClose}
              aria-current={c.href === current ? "page" : undefined}
              className="group/item flex items-center justify-between gap-6 rounded-xl px-4 py-2.5 text-sm font-medium text-header-text transition-colors hover:bg-header-hover hover:text-ink aria-[current=page]:bg-header-hover aria-[current=page]:text-brand"
            >
              {c.label}
              <span aria-hidden className="text-brand opacity-0 transition-[opacity,translate] duration-200 group-hover/item:translate-x-0.5 group-hover/item:opacity-100">
                →
              </span>
            </Link>
          </li>
        ))}
        {item.all && (
          <li className={`mt-2 border-t border-ink/8 pt-2 ${wide ? "col-span-2" : ""}`}>
            <Link
              href={item.all.href}
              onClick={onClose}
              aria-current={item.all.href === current ? "page" : undefined}
              className="bg-brand-gradient group/all aria-[current=page]:ring-2 aria-[current=page]:ring-ink flex items-center justify-between gap-6 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(46,75,255,0.7)] transition-shadow hover:shadow-[0_12px_26px_-8px_rgba(46,75,255,0.95)]"
            >
              {item.all.label}
              <span aria-hidden className="transition-[translate] duration-200 group-hover/all:translate-x-1">
                →
              </span>
            </Link>
          </li>
        )}
      </ul>
    </li>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  // At the top of the page the header floats as an island; once scrolling starts it docks as a slim full-width bar.
  const [docked, setDocked] = useState(false);
  // Size transitions start only after the first scroll check, so a page loaded mid-scroll does not visibly shrink.
  const [sized, setSized] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Sliding hover pill: keeps its last position while hidden so it glides in from where it was.
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });
  const navRef = useRef<HTMLElement>(null);
  const pillItem = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setDocked(window.scrollY > 24);
    onScroll();
    const raf = requestAnimationFrame(() => setSized(true));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const panel = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>("#mobile-menu, ul[id]");
        if (panel?.id) document.querySelector<HTMLElement>(`[aria-controls="${panel.id}"]`)?.focus();
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    // The header stays mounted across routes, so Back and Forward must close its menus too.
    const onPopState = () => {
      setOpenMenu(null);
      setMobileOpen(false);
    };
    window.addEventListener("popstate", onPopState);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Docking resizes the nav, so the pill is measured again to stay behind its item.
  useEffect(() => {
    if (!navRef.current) return;
    const observer = new ResizeObserver(() => {
      const li = pillItem.current;
      if (li) setPill((p) => ({ ...p, left: li.offsetLeft, width: li.offsetWidth }));
    });
    observer.observe(navRef.current);
    return () => observer.disconnect();
  }, []);

  const moveTo = (li: HTMLLIElement) => {
    pillItem.current = li;
    setPill({ left: li.offsetLeft, width: li.offsetWidth, visible: true });
  };
  const track: TrackProps = {
    onMouseEnter: (e) => moveTo(e.currentTarget),
    // Only when focus lands on the item itself, not inside its open dropdown panel.
    onFocus: (e) => {
      if (e.target.parentElement === e.currentTarget) moveTo(e.currentTarget);
    },
  };
  const hidePill = () => setPill((p) => ({ ...p, visible: false }));
  const onNavBlur = (e: FocusEvent<HTMLUListElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hidePill();
  };

  // Following any header link, including the logo and Contact Us, closes both menus.
  const onLinkClick = (e: ReactMouseEvent<HTMLElement>) => {
    if (!(e.target as HTMLElement).closest("a")) return;
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header onClick={onLinkClick} className={`site-header pointer-events-none fixed inset-x-0 top-0 z-50 ${sized ? "transition-[padding] duration-300 ease-out" : ""} ${docked ? "" : "px-3 pt-3 sm:px-5 lg:px-10 lg:pt-4"}`}>
      {/* Island: a 1px rotating gradient ring around a white capsule. Docked, only the ring's bottom edge shows, as a line. */}
      <div
        className={`island-ring pointer-events-auto relative mx-auto ${sized ? "transition-[max-width,border-radius,padding,box-shadow] duration-300 ease-out" : ""} ${
          docked ? "max-w-[100vw] rounded-none pb-px shadow-[0_8px_24px_rgba(6,10,34,0.14)]" : "max-w-[1400px] rounded-[26px] p-px shadow-[0_18px_50px_rgba(4,7,26,0.4)]"
        }`}
      >
        <div className={`bg-white ${sized ? "transition-[border-radius] duration-300 ease-out" : ""} ${docked ? "rounded-none" : "rounded-[25px]"}`}>
          <div
            className={`relative mx-auto flex items-center justify-between ${sized ? "transition-[height,padding,max-width] duration-300 ease-out" : ""} ${
              docked ? "h-[52px] max-w-[1368px] px-6 lg:h-14" : "h-16 max-w-[1400px] pr-2.5 pl-4 lg:h-20 lg:pr-3 lg:pl-6"
            }`}
          >
            <Link href={routes.home} className="relative z-10 shrink-0 rounded-lg" aria-label="Metamind Systems home">
              <Image
                src="/assets/brand/logo-print.svg"
                alt=""
                width={210}
                height={60}
                preload
                unoptimized
                className={`w-auto ${sized ? "transition-[height] duration-300 ease-out" : ""} ${docked ? "h-8 lg:h-9" : "h-[38px] lg:h-[50px]"}`}
              />
            </Link>

            <nav ref={navRef} aria-label="Main" className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
              <ul
                onMouseLeave={hidePill}
                onBlur={onNavBlur}
                className={`relative flex items-center gap-0.5 rounded-full border border-ink/10 bg-header-pill shadow-[inset_0_1px_2px_rgba(11,21,48,0.06)] ${docked ? "p-1" : "p-1.5"}`}
              >
                <span
                  aria-hidden
                  style={{ left: pill.left, width: pill.width }}
                  className={`pointer-events-none absolute rounded-full bg-white shadow-[0_2px_10px_rgba(11,21,48,0.1)] transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] ${
                    pill.visible ? "opacity-100" : "opacity-0"
                  } ${docked ? "inset-y-1" : "inset-y-1.5"}`}
                />
                {items.map((item) =>
                  item.children ? (
                    <Dropdown
                      key={item.label}
                      item={item}
                      open={openMenu === item.label}
                      docked={docked}
                      current={pathname}
                      onToggle={() => setOpenMenu((m) => (m === item.label ? null : item.label))}
                      onClose={() => setOpenMenu(null)}
                      track={track}
                    />
                  ) : (
                    <li key={item.label} className="relative" {...track}>
                      <Link
                        href={item.href}
                        aria-current={item.href === pathname ? "page" : undefined}
                        className={`relative flex items-center rounded-full tracking-[-0.01em] ${docked ? "h-8 px-4 text-sm pointer-coarse:h-11" : "h-10 px-3 text-sm xl:px-5 xl:text-[15px]"} ${
                          item.href === pathname
                            ? activeClass
                            : "font-medium text-header-text transition-colors duration-200 hover:text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="relative z-10 flex items-center gap-2.5">
              {showDraftContent && (
                <button
                  type="button"
                  aria-label="Search (not yet available)"
                  title="Search is not available yet"
                  disabled
                  className={`hidden items-center justify-center overflow-hidden rounded-full border border-ink/8 bg-header-pill xl:flex ${docked ? "size-10" : "size-[52px]"}`}
                >
                  <Icon name="search-dark" size={52} />
                </button>
              )}
              <Link
                href={routes.contact}
                aria-current={pathname === routes.contact ? "page" : undefined}
                className={`group hidden items-center rounded-full bg-ink font-semibold tracking-[-0.01em] text-white shadow-[0_8px_24px_rgba(11,21,48,0.22)] transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(46,75,255,0.4)] sm:flex ${docked ? "gap-2.5 py-1 pr-1 pl-4 text-sm pointer-coarse:py-1.5" : "gap-3.5 py-1.5 pr-1.5 pl-6 text-[15px]"}`}
              >
                Contact Us
                <Icon name="arrow-circle-40" size={docked ? 32 : 40} className="transition-transform duration-300 group-hover:rotate-45" />
              </Link>
              <button
                type="button"
                className="flex size-11 items-center justify-center rounded-full border focus-visible:outline-offset-1! border-ink/10 bg-header-pill text-ink lg:hidden"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileOpen((o) => !o)}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  {mobileOpen ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile: the menu opens inside the island, as a card that drops from the capsule. */}
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            hidden={!mobileOpen}
            className="max-h-[calc(100dvh-104px)] animate-dropdown-in overflow-y-auto border-t border-ink/8 px-5 pt-2 pb-5 lg:hidden"
          >
            <ul className="flex flex-col">
              {items.map((item) => (
                <li key={item.label} className="border-b border-ink/8 last:border-b-0">
                  <Link href={item.href} onClick={() => setMobileOpen(false)} aria-current={!item.children && item.href === pathname ? "page" : undefined} className="block py-3.5 text-base font-medium text-ink aria-[current=page]:font-semibold aria-[current=page]:text-brand">
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className={`pb-3 pl-3 ${item.children.length > 8 ? "grid grid-cols-2 gap-x-4" : ""}`}>
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link href={c.href} onClick={() => setMobileOpen(false)} aria-current={c.href === pathname ? "page" : undefined} className="block py-1.5 text-sm text-header-text aria-[current=page]:font-semibold aria-[current=page]:text-brand">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                      {item.all && (
                        <li className={item.children.length > 8 ? "col-span-2" : ""}>
                          <Link href={item.all.href} onClick={() => setMobileOpen(false)} aria-current={item.all.href === pathname ? "page" : undefined} className="bg-brand-gradient aria-[current=page]:ring-2 aria-[current=page]:ring-ink mt-2 flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-white">
                            {item.all.label}
                            <span aria-hidden>→</span>
                          </Link>
                        </li>
                      )}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <Link href={routes.contact} onClick={() => setMobileOpen(false)} aria-current={pathname === routes.contact ? "page" : undefined} className="mt-4 flex items-center justify-center rounded-full bg-ink py-3 text-[15px] font-semibold text-white">
              Contact Us
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

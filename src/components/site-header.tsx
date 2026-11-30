"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { nav, routes, type NavItem } from "@/content/site";
import { showDraftContent } from "@/lib/flags";
import { Icon } from "./ui";

const items = showDraftContent ? nav : nav.filter((i) => i.href !== routes.blog);

function Dropdown({ item, open, onToggle, onClose }: { item: NavItem; open: boolean; onToggle: () => void; onClose: () => void }) {
  const id = useId();
  return (
    <li className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="flex h-10 items-center gap-2 rounded-full px-5 text-[15px] font-medium tracking-[-0.01em] text-on-dark-soft transition-colors hover:text-white"
      >
        {item.label}
        <Icon name="nav-chevron" size={[8, 4]} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        id={id}
        hidden={!open}
        className="absolute top-[calc(100%+14px)] left-1/2 min-w-60 -translate-x-1/2 rounded-2xl border border-white/14 bg-navy/90 p-2 shadow-[0_24px_60px_rgba(11,21,48,0.45)] backdrop-blur-xl"
      >
        {item.children?.map((c) => (
          <li key={c.label}>
            <a href={c.href} onClick={onClose} className="block rounded-xl px-4 py-2.5 text-sm font-medium text-on-dark-soft hover:bg-white/8 hover:text-white">
              {c.label}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-300 ${
        scrolled || mobileOpen ? "bg-navy/80 shadow-[0_10px_30px_rgba(4,7,26,0.35)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="relative flex h-[76px] items-center justify-between px-5 lg:h-[100px] lg:px-[60px]">
        <a href={routes.home} className="relative z-10 shrink-0" aria-label="Metamind Systems home">
          <Image src="/assets/brand/logo-reversed.svg" alt="" width={210} height={60} preload unoptimized className="h-[43px] w-auto lg:h-[60px]" />
        </a>

        <nav ref={navRef} aria-label="Main" className="absolute top-[27px] left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex items-center gap-0.5 rounded-full border border-white/14 bg-white/6 p-1.5 backdrop-blur-[24px]">
            {items.map((item, i) =>
              item.children ? (
                <Dropdown
                  key={item.label}
                  item={item}
                  open={openMenu === item.label}
                  onToggle={() => setOpenMenu((m) => (m === item.label ? null : item.label))}
                  onClose={() => setOpenMenu(null)}
                />
              ) : (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-current={i === 0 ? "page" : undefined}
                    className={`flex h-10 items-center rounded-full px-5 text-[15px] tracking-[-0.01em] transition-colors ${
                      i === 0
                        ? "bg-brand-gradient font-semibold text-white shadow-[0_6px_18px_rgba(58,75,255,0.45)]"
                        : "font-medium text-on-dark-soft hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-3">
          {showDraftContent && (
            <button
              type="button"
              aria-label="Search (not yet available)"
              title="Search is not available yet"
              disabled
              className="hidden size-[52px] items-center justify-center rounded-full border border-white/14 bg-white/6 backdrop-blur-[24px] lg:flex"
            >
              <Icon name="search" size={52} />
            </button>
          )}
          <a
            href={routes.contact}
            className="group hidden items-center gap-3.5 rounded-full bg-white py-1.5 pr-1.5 pl-6 text-[15px] font-semibold tracking-[-0.01em] text-[#0b1148] shadow-[0_8px_24px_rgba(46,75,255,0.35)] transition-transform hover:-translate-y-0.5 sm:flex"
          >
            Contact Us
            <Icon name="arrow-circle-40" size={40} className="transition-transform group-hover:rotate-45" />
          </a>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full border border-white/14 bg-white/6 text-white lg:hidden"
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

      <nav id="mobile-menu" aria-label="Mobile" hidden={!mobileOpen} className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 bg-navy px-5 pt-2 pb-6 lg:hidden">
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.label} className="border-b border-white/8">
              <a href={item.href} onClick={() => setMobileOpen(false)} className="block py-3.5 text-base font-medium text-white">
                {item.label}
              </a>
              {item.children && (
                <ul className="pb-3 pl-3">
                  {item.children.map((c) => (
                    <li key={c.label}>
                      <a href={c.href} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-on-dark-soft">
                        {c.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <a href={routes.contact} onClick={() => setMobileOpen(false)} className="mt-5 flex items-center justify-center rounded-full bg-white py-3 text-[15px] font-semibold text-[#0b1148]">
          Contact Us
        </a>
      </nav>
    </header>
  );
}

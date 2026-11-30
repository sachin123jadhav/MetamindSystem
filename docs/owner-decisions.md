# Owner decisions

Status of every content and behaviour question the homepage build raised (2026-11-30). "Built as" means what the code does today. The owner can overrule any of these by editing `src/content/site.ts` or `src/lib/flags.ts`.

## Open: needs the owner's answer

| # | Question | Built as | Where to change |
|---|---|---|---|
| 1 | **Industry count.** Hero copy says "eight industries", the impact strip says "6", and the carousel and FAQ list nine. | Figma copy kept verbatim (8 / 6 / 9). | `hero.body`, `impact.stats`, `industries` |
| 2 | Is **"AI Lab India"** an approved public name? (hero, "Why AI Lab India" section) | Kept as in Figma. | `hero.body`, `why-ai-lab.tsx` |
| 3 | **Product names, status and URLs** for AyushCare, WorkFusion HRMS and DMS. | Names and descriptions as in Figma. Product arrows are decorative, and footer product links go to the on-page products block. | `products`, `productLinks` |
| 4 | Approval to show the **AI provider names** Anthropic, OpenAI, Google, BharatGen and Sarvam. | Shown, as in Figma. | `tiers[].providers` |
| 5 | **Testimonials** are Figma placeholders ("[Client quote]", "[Client logo]"). | Hidden in production; shown only in draft preview. | Supply real approved quotes and logos, then render `<Testimonials />` outside the draft flag in `page.tsx` |
| 6 | **Latest Insights:** are the three articles real and approved? Where do they link? | Hidden in production (the handoff says "hide until ready"); draft preview only. The **Blog** nav item is hidden with it. | `posts`, `page.tsx`, `site-header.tsx` |
| 7 | **Ask AI** assistant: there is no approved API, privacy scope or fallback. | Hidden in production. In draft preview it is a launcher that links to the contact form, with "Preview" copy instead of the Figma "Online / Ask me anything" text, so it never poses as a live chatbot. | `ask-ai-launcher.tsx` |
| 8 | **Contact form delivery:** recipient or CRM, privacy text. | Validates in the browser. Reports success only after `NEXT_PUBLIC_CONTACT_ENDPOINT` returns 2xx. Without an endpoint it says nothing was sent and gives the email and phone. | `NEXT_PUBLIC_CONTACT_ENDPOINT` |
| 9 | **Search** behaviour. | Search button hidden in production; disabled placeholder in draft preview. | `site-header.tsx` |
| 10 | **Social profile URLs** (LinkedIn, Instagram). | Icons are hidden until a URL is set. | `social` |
| 11 | **Legal and other pages:** Privacy Policy, Terms of Use, Careers, Team. | Shown as plain text (not links) until the pages exist. | `footer.company`, `site-footer.tsx` |
| 12 | **Destinations of page-level CTAs** ("View All Industries", "View All Services", "Discover Metamind", nav items). Only the homepage exists. | In-page anchors (`routes` in `site.ts`). "View All Industries" points at the industries section itself. | `routes` |
| 13 | Verify **phone, email and office details**: +91 20 26059659, info@metamindsystem.com, Kothrud, Pune – 411038, TX, USA. | Shown as in Figma; phone and email are tap-to-call / mailto links. | `contact` |
| 14 | **Copyright year** (2026). | As in Figma. | `footer.copyright` |
| 16 | **"Certified AI engineers"** (Why AI Lab India tile "Fast launches") is a certification claim. Which certification? | Kept as in Figma. | `whyTiles` |

## Decided by the build (delegated, recorded so they can be overruled)

- **Responsive layouts.** Figma has only the 1920px desktop frame. Tablet and mobile layouts were derived from it: columns stack, type scales down, the carousel scrolls with swipe or snap, and the header becomes a menu button with a full-width panel.
- **Fonts.** The frame uses four families: Rajdhani, Nunito, Inter and Playfair Display Medium Italic. All are self-hosted. CLAUDE.md listed only the first two; the Figma file is the source of truth.
- **Illustrations as images.** Five illustration panels are exported as SVG images with descriptive alt text rather than rebuilt as live HTML: the Model Router panel, the three capability diagrams and the patient-vitals preview.
- **Hero animation (resolved #15).** The hero plays the file's own animated GIF, converted to a 1.5 MB looping WebM. It runs on desktop only, pauses off-screen, and has a Pause background button. The static first frame shows on mobile, with reduced motion or data saver, and in browsers without WebM support. The sparkles follow the Figma hover prototype: rest, then Hover A, then A and B alternating, each held 0.5 s after its 450 ms ease-out-cubic transition.
- **Motion.** The site uses an AI motion language taken from the Figma file's own motion components.
  - **From the Figma prototype:** hero sparkles; the carousel moves a page at a time over 500 ms ease-in-out-cubic; the ribbons move at 60 px/s (durations set from the Figma track widths); the FAQ expands and collapses over 300 ms ease-out-cubic.
  - **From the file's AI components ("Scan sweep", "HUD scan frame", "Live pulse", "Industry card" hover):** a continuous scan sweep on industry cards; on hover a target-lock frame with an "AI · ANALYSING" tag, plus image zoom and a gradient arrow; pulsing Live dots.
  - **Added in the same style:** a data packet flowing through the Model Router diagram into the selected tier; drifting neural-network backdrops in the dark sections; a slow gradient drift on accent headings; hero copy that rises in on load; content that fades up on scroll (CSS scroll-driven, so there is no hidden content without support); and lift-and-glow hovers on cards.
  - **Safeguards:** all motion stops or stays still under `prefers-reduced-motion`. Canvases and video pause off-screen. A site-wide "Pause animations" button (bottom left) pauses everything: CSS animations, the Model Router flow, the neural canvases and the hero video. The choice is remembered for the visitor's next visit. The neural canvases run on desktop only and not with data saver. The heading shimmer plays twice and stops. The HUD beam runs only while a card is hovered. The HUD shows no numeric readouts, so it can't be read as a real statistic.
- **Contrast.** The Figma grey `#8a91a8` used for small labels and dates is 3.1:1 on white, which fails WCAG AA. It is darkened to `#6f768c` (4.5:1). Inactive FAQ numbers keep the Figma `#9aa3c0`; they are decorative ordinals.
- **Decorative arrows.** The arrow circles on industry cards and product cards are decorative (`aria-hidden`) until those pages exist (see #3 and #12).
- **Footer "Blog" link** is hidden together with the Latest Insights section.
- **Draft preview flag.** `NEXT_PUBLIC_SHOW_DRAFT_CONTENT=1` shows the full Figma page, including the gated sections above, and marks the page `noindex`. Leave it unset in production.

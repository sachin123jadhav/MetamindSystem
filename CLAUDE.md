@AGENTS.md

# Claude Instructions — Metamind Website

Implement the owner-approved Metamind homepage from the Figma frame `metamind Option 3`.
Current Figma source: file `Uzge8AV1WoZeiO1dLjc61V` ("Metamind (Copy)"), page node `2001:8`.

## Stack (owner-approved 2026-11-30)
Next.js 16 (App Router) + React 19 + TypeScript, Tailwind CSS v4, npm, Node 22, hosted on Vercel/Netlify.
Fonts are self-hosted from `src/app/fonts/` via `next/font/local`. Do not use `next/font/google`.

## Workflow
1. Inspect the full Figma frame, including interactions and responsive variants. If inaccessible, ask for access or exported screenshots; never pretend to have inspected it.
2. Reuse existing components and conventions. Build reusable, maintainable sections.
3. Export the exact visible assets into `public/assets/` and record them in `docs/asset-manifest.md`. Never ship temporary Figma asset URLs.
4. Implement semantic, accessible and responsive UI: keyboard navigation, visible focus, labels, error states and reduced-motion support.
5. Run `npm run lint`, `npm run typecheck` and `npm run build`. Fix errors introduced by your work.

## Design direction
- Preserve the Metamind logo and approved design.
- Dark AI-led hero, glass-style header, blue/indigo/violet gradient accents, pale blue highlights, pill-shaped CTAs, varied light/dark section rhythm.
- Typography (confirmed from the Figma file, 2026-11-30): Rajdhani Bold/SemiBold (display), Nunito Regular (body copy), Inter Regular–Bold (UI text), Playfair Display Medium Italic (accent heading lines). Colour tokens live in `src/app/globals.css`; take new values from Figma, do not guess them.
- Use approved Figma media and section imagery; avoid generic robot stock imagery.

## Content safeguards
- Copy source: the owner's "Metamind website content – designer copy.docx" (2026-12-30). Industry count is nine everywhere.
- Use "Metamind Systems" for the company, never "Metamind" alone, and "Metamind AI Lab" for the lab (where the Figma says "AI Lab India"). Exceptions: the legal name, "Metamind DMS", the "BEL – Persistent – Metamind MoU" title and its linked labels, the logo wordmark, and the hero line "Applied Metamind AI Lab · Pune, India".
- Testimonials are placeholders. Never publish fake testimonials or client logos.
- Use approved articles only; do not fabricate blog cards.
- Products are WorkFusion HRMS, Vaarta, DMS and Mini ERP (owner, 2026-12-30; overrides the document). Do not mention AyushCare on the website until the owner says so, except in the hero stats strip, where the owner asked for it.
- Confirm approval to show AI provider names (Anthropic, OpenAI, Google, BharatGen, Sarvam).
- Verify phone, email, office addresses, social URLs and legal links.
- Never invent customers, logos, partnerships, certifications, statistics or outcomes.
- Do not create a fake live Ask AI chatbot. Require an approved API, privacy scope and fallback behaviour.
- Do not show successful form submission unless a real delivery endpoint confirms it.

## Done means
Visual fidelity to Figma; responsive desktop/tablet/mobile; no overflow or broken assets; functional links/actions; accessible controls; reduced-motion behaviour; project checks passing; unresolved owner decisions documented.

# Metamind Systems — Website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4

## Getting started
Requires Node 22 (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts
| Command | Purpose |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |

## Structure
```
src/app/            routes (home, services/*, products/*, team, careers, legal), shared layout, design tokens (globals.css)
src/app/fonts/      self-hosted Rajdhani, Nunito, Inter, Playfair Display (SIL OFL)
src/components/     one file per homepage section, page-hero.tsx and inner-pages.tsx templates, ui.tsx primitives
src/content/site.ts shared and homepage copy, links and contact details
src/content/pages.ts service, product, team and careers copy, with SEO titles and descriptions
src/lib/flags.ts    environment-driven switches (draft content, contact endpoint)
public/assets/      brand/, hero/, industries/, icons/, insights/, sections/ (exported from Figma)
docs/               asset-manifest.md, owner-decisions.md
```

## Environment variables
| Variable | Default | Effect |
|---|---|---|
| `NEXT_PUBLIC_SHOW_ASK_AI_DEMO` | unset | `1` shows the Ask AI demo (prepared answers, no AI) on a preview deploy. It always shows under `npm run dev`. Keep unset on the live site. |
| `NEXT_PUBLIC_SHOW_DRAFT_CONTENT` | unset | `1` shows sections that aren't approved for publication yet (testimonial placeholders, blog cards, Ask AI preview, search button) and marks the page `noindex`. Use it only for design-review previews. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | unset | URL the contact form POSTs JSON to (`name`, `email`, `organisation`, `phone`, `interest`, `message`). Success is shown only on a 2xx response. Unset: the form validates, then tells the visitor nothing was sent and gives the email and phone. |

On Vercel, a changed variable takes effect only after a new deployment. Remove `NEXT_PUBLIC_SHOW_ASK_AI_DEMO` and redeploy before connecting the real domain: it shows the demo chat and keeps the site out of search engines.

Both are read at build time, so rebuild after changing them.

## Design source
Figma: "Metamind (Copy)", frame `metamind Option 3` (node `2214:2`). Desktop is built at the Figma 1920px artboard. The homepage has since grown with the owner's content document (Track record section, longer copy), so section positions no longer match the frame. The inner pages have no Figma design and reuse the homepage's components. Tablet and mobile are derived from it (Figma has no responsive variants). Open content questions are tracked in `docs/owner-decisions.md`. Project rules for contributors and Claude are in `CLAUDE.md`.

## Deployment
Vercel or Netlify: import the repo, framework preset "Next.js", Node 22. Set `NEXT_PUBLIC_CONTACT_ENDPOINT` once the delivery provider is approved. Leave `NEXT_PUBLIC_SHOW_DRAFT_CONTENT` unset in production.

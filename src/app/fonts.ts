import localFont from "next/font/local";

// Self-hosted (SIL Open Font License). Families and weights are the ones the Figma frame
// "metamind Option 3" actually uses (confirmed from the .fig export, 2026-11-30):
// Rajdhani SemiBold/Bold (display), Nunito Regular (body copy), Inter Regular–Bold (UI text),
// Playfair Display Medium Italic (accent half of section headings).
export const rajdhani = localFont({
  src: [
    { path: "./fonts/rajdhani-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/rajdhani-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-rajdhani",
  display: "swap",
});

// Headings (h1–h4) use Montserrat SemiBold/Bold: owner decision 2026-12-22, replacing Rajdhani for titles only.
export const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/montserrat-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
  // Next's size-adjusted Arial fallback (~118%) is wider than Montserrat in uppercase and would wrap the
  // hero title past three lines if the font failed to load. Plain Arial fits.
  adjustFontFallback: false,
});

export const nunito = localFont({
  src: [{ path: "./fonts/nunito-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--font-nunito",
  display: "swap",
});

export const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/inter-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const playfair = localFont({
  src: [{ path: "./fonts/playfair-display-latin-500-italic.woff2", weight: "500", style: "italic" }],
  variable: "--font-playfair",
  display: "swap",
});

# Figma exports (input for the build)

Drop exports from Figma file "Metamind (Copy)", frame `metamind Option 3`, into the folders below.
Keep Figma layer names as file names where possible (e.g. `hero-background.png`).
This folder is build input only; the site serves assets from `public/assets/`.

## frames/  (reference renders, PNG at 1x, plus 2x if easy)
- `desktop.png` — the full `metamind Option 3` frame (select frame → Export → PNG)
- `tablet.png`, `mobile.png` — if responsive variants exist
- Optional: one PNG per section (header, hero, impact strip, industries, products, etc.)
  for close comparison

## images/  (photos and raster artwork)
- Every photo / background / illustration at 2x, PNG or JPG
- Tip: select the image layer → Export → 2x

## icons/  (vector)
- Logo, icons, decorative shapes as SVG (select layer → Export → SVG)

## styles.md  (or screenshots of the panels)
- Colour styles / variables: name + hex (Figma: right panel with nothing selected → Local styles / Variables)
- Text styles: name, font, weight, size, line height, letter spacing
- Anything interactive: hover states, carousel behaviour, menu on mobile, links/URLs

Partial exports are fine. Missing values will be listed as open questions, not guessed.

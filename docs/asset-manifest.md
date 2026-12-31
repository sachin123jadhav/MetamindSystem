# Asset Manifest

Every file in `public/assets/` and the Figma layer it came from. Source: Figma file `Uzge8AV1WoZeiO1dLjc61V` ("Metamind (Copy)"), frame `metamind Option 3` (node `2214:2`), exported 2026-11-30 from the owner-supplied `.fig` file.

- **Raster images** are the original image fills embedded in the `.fig` (byte-identical, not re-encoded). `next/image` serves resized WebP at runtime (Next default formats).
- **SVGs** were rendered from the layers' own vector geometry. Text inside illustrations is converted to outlines, so those images carry descriptive `alt` text in the components.
- "no-bg" means the layer's frosted-glass background was left out of the SVG and is drawn in CSS instead (real `backdrop-filter` blur can't live inside an SVG image).
- The hero sparkles are drawn in code (`hero-sparkles.tsx`) from the three variants of the "Hero Sparkles (hover)" component, so they can animate.
- No temporary Figma URLs are used anywhere.
- Two icons are not from Figma: `ribbon-indian-language-ai.svg` and `ribbon-e-governance.svg` (40x40), drawn in the ribbon set's style on 2026-12-30 for the two tags added by the content document.
- Three more icons are not from Figma: `product-vaarta.svg` and `product-mini-erp.svg` (48x48) and `spark-periwinkle.svg` (10x10), drawn in the product set's style on 2026-12-30.
- The hero video and still image were edited on 2026-12-30: the cards drawn into it were removed (see `owner-decisions.md`), so they are no longer byte-identical to the Figma fill.

| Figma node | Layer | Local file | Format | Size (px) | Notes | Bytes |
|---|---|---|---|---|---|---|
| `2221:1072` | Logo (reversed), unused since the header went white on 2026-12-22 | `public/assets/brand/logo-reversed.svg` | SVG | 210x60 |  | 43379 |
| `2240:1986` | Logo (original) | `public/assets/brand/logo.svg` | SVG | 210x60 |  | 43379 |
| — (owner file `PRINTMEDIA/LOGO.svg`, CorelDRAW 2021) | Logo (print master, full colour), used in the header since 2026-12-22 | `public/assets/brand/logo-print.svg` | SVG | 7906.69x2271.26 viewBox |  | 35712 |
| — (derived 2026-12-22) | Nav chevron and search icon, dark variants for the white header | `public/assets/icons/nav-chevron-dark.svg`, `public/assets/icons/search-dark.svg` | SVG | 8x4, 52x52 |  | — |
| `2214:982` | AI Hero Video – vector + Healthcare AI (GIF loop), edited 2026-12-30, see note above | `public/assets/hero/hero-ai-core-bg.webm` | WebM (VP9) | 1920x832, 10 s, 150 frames | The paint's `animatedImage` GIF (5.4 MB), re-encoded to VP9 at 1.2 Mbps with exact per-frame timing and the colour range written into the file. Desktop only | 901494 |
| `2221:1257` | Backdrop | `public/assets/sections/why-backdrop.svg` | SVG | 1920x890 |  | 79130 |
| `2240:1473` | Backdrop | `public/assets/sections/about-backdrop.svg` | SVG | 1920x790 |  | 658 |
| `2240:1663` | Backdrop | `public/assets/sections/testimonials-backdrop.svg` | SVG | 1920x940 |  | 658 |
| `2221:1319` | AI panel | `public/assets/sections/model-router.svg` | SVG | 710x787 (630x707 layer + 40px padding for its shadow) |  | 197016 |
| `2240:1567` | Illustration | `public/assets/sections/capability-applied-rd.svg` | SVG | 384x210 |  | 34763 |
| `2240:1598` | Illustration | `public/assets/sections/capability-vertical-delivery.svg` | SVG | 384x210 |  | 27675 |
| `2240:1630` | Illustration | `public/assets/sections/capability-platform-governance.svg` | SVG | 384x210 |  | 29509 |
| `2214:66` | SVG | `public/assets/icons/arrow-up-right-sm.svg` | SVG | 14x14 |  | 590 |
| `2214:70` | SVG | `public/assets/icons/arrow-right-sm.svg` | SVG | 14x14 |  | 594 |
| `2221:1118` | Carousel / Prev | `public/assets/icons/carousel-prev.svg` | SVG | 60x60 |  | 1518 |
| `2221:1120` | Carousel / Next | `public/assets/icons/carousel-next.svg` | SVG | 60x60 |  | 1559 |
| `2221:1134` | Arrow button | `public/assets/icons/arrow-button-white.svg` | SVG | 52x52 |  | 992 |
| `2221:1252` | arrow circle | `public/assets/icons/arrow-circle-48.svg` | SVG | 48x48 |  | 1251 |
| `2221:1107` | arrow circle | `public/assets/icons/arrow-circle-40.svg` | SVG | 40x40 |  | 1243 |
| `2240:1564` | Frame | `public/assets/icons/arrow-circle-44.svg` | SVG | 44x44 |  | 1227 |
| `2240:1831` | Frame | `public/assets/icons/arrow-circle-44b.svg` | SVG | 44x44 |  | 1223 |
| `2240:1885` | Frame | `public/assets/icons/arrow-circle-dark-44.svg` | SVG | 44x44 |  | 964 |
| `2240:1841` | Read arrow | `public/assets/icons/read-arrow.svg` | SVG | 48x48 |  | 988 |
| `2221:1300` | icon | `public/assets/icons/why-applied.svg` | SVG | 46x46 |  | 1562 |
| `2221:1305` | icon | `public/assets/icons/why-model-agnostic.svg` | SVG | 46x46 |  | 1413 |
| `2221:1310` | icon | `public/assets/icons/why-india-first.svg` | SVG | 46x46 |  | 1932 |
| `2221:1315` | icon | `public/assets/icons/why-fast-launches.svg` | SVG | 46x46 |  | 2021 |
| `2240:2242` | Frame | `public/assets/icons/ribbon-ai-agents.svg` | SVG | 40x40 |  | 2405 |
| `2240:2247` | Frame | `public/assets/icons/ribbon-healthcare-ai.svg` | SVG | 40x40 |  | 1687 |
| `2240:2252` | Frame | `public/assets/icons/ribbon-sovereign-ai.svg` | SVG | 40x40 |  | 1622 |
| `2240:2257` | Frame | `public/assets/icons/ribbon-document-ai.svg` | SVG | 40x40 |  | 1919 |
| `2240:2262` | Frame | `public/assets/icons/ribbon-generative-ai.svg` | SVG | 40x40 |  | 2082 |
| `2240:2037` | Frame | `public/assets/icons/ribbon-machine-learning.svg` | SVG | 40x40 |  | 1461 |
| `2240:2042` | Frame | `public/assets/icons/ribbon-llm-integration.svg` | SVG | 40x40 |  | 1727 |
| `2240:2047` | Frame | `public/assets/icons/ribbon-intelligent-automation.svg` | SVG | 40x40 |  | 1832 |
| `2240:2052` | Frame | `public/assets/icons/ribbon-computer-vision.svg` | SVG | 40x40 |  | 1739 |
| `2240:2057` | Frame | `public/assets/icons/ribbon-data-engineering.svg` | SVG | 40x40 |  | 3221 |
| `2240:2245` | separator | `public/assets/icons/ribbon-separator-violet.svg` | SVG | 22x22 |  | 316 |
| `2240:2040` | separator | `public/assets/icons/ribbon-separator-white.svg` | SVG | 22x22 |  | 316 |
| `2221:1392` | Vector | `public/assets/icons/arrow-right-blue.svg` | SVG | 13x10 |  | 679 |
| `2240:1500` | Vector | `public/assets/icons/arrow-right-white.svg` | SVG | 13x10 |  | 679 |
| `2221:1394` | icon | `public/assets/icons/tier-global.svg` | SVG | 56x56 |  | 1918 |
| `2221:1423` | icon | `public/assets/icons/tier-sovereign.svg` | SVG | 56x56 |  | 2112 |
| `2221:1450` | icon | `public/assets/icons/tier-open-weight.svg` | SVG | 56x56 |  | 2348 |
| `2221:1409` | Frame | `public/assets/icons/check-blue.svg` | SVG | 22x22 |  | 1016 |
| `2221:1438` | Frame | `public/assets/icons/check-cyan.svg` | SVG | 22x22 |  | 1016 |
| `2240:1483` | icon | `public/assets/icons/feature-decision.svg` | SVG | 30x30 |  | 2000 |
| `2240:1487` | icon | `public/assets/icons/feature-realtime.svg` | SVG | 30x30 |  | 1596 |
| `2240:1491` | icon | `public/assets/icons/feature-automation.svg` | SVG | 30x30 |  | 2220 |
| `2240:1495` | icon | `public/assets/icons/feature-secure.svg` | SVG | 30x30 |  | 1579 |
| `2240:1531` | icon | `public/assets/icons/product-hrms.svg` | SVG | 48x48 |  | 2523 |
| `2240:1545` | icon | `public/assets/icons/product-dms.svg` | SVG | 48x48 |  | 1980 |
| `2240:1510` | Arrow | `public/assets/icons/product-arrow.svg` | SVG | 40x40 |  | 1410 |
| `2240:1517` | Vector | `public/assets/icons/spark-green.svg` | SVG | 10x10 |  | 283 |
| `2240:1540` | Vector | `public/assets/icons/spark-violet.svg` | SVG | 10x10 |  | 283 |
| `2240:1554` | Vector | `public/assets/icons/spark-cyan.svg` | SVG | 10x10 |  | 283 |
| `2240:1671` | Testimonials / Prev | `public/assets/icons/testimonials-prev.svg` | SVG | 56x56 |  | 1464 |
| `2240:1673` | Testimonials / Next | `public/assets/icons/testimonials-next.svg` | SVG | 56x56 |  | 1345 |
| `2240:1729` | Toggle | `public/assets/icons/faq-open.svg` | SVG | 40x40 |  | 983 |
| `2240:1721` | Toggle | `public/assets/icons/faq-closed.svg` | SVG | 40x40 |  | 867 |
| `2240:1756` | Vector | `public/assets/icons/select-chevron.svg` | SVG | 10x5 |  | 587 |
| `2240:1908` | Social / LinkedIn | `public/assets/icons/social-linkedin.svg` | SVG | 42x42 |  | 1706 |
| `2240:1911` | Social / Instagram | `public/assets/icons/social-instagram.svg` | SVG | 42x42 |  | 3045 |
| `2240:1947` | icon Phone | `public/assets/icons/contact-phone.svg` | SVG | 40x40 |  | 2391 |
| `2240:1951` | icon Email | `public/assets/icons/contact-email.svg` | SVG | 40x40 |  | 1643 |
| `2240:1955` | icon India office | `public/assets/icons/contact-india.svg` | SVG | 40x40 |  | 3435 |
| `2240:1959` | icon USA office | `public/assets/icons/contact-usa.svg` | SVG | 40x40 |  | 3041 |
| `2240:2007` | AI icon | `public/assets/icons/impact-ai.svg` | SVG | 52x52 |  | 1202 |
| `2221:1096` | chevron | `public/assets/icons/nav-chevron.svg` | SVG | 8x4 |  | 576 |
| `2221:1103` | Search button | `public/assets/icons/search.svg` | SVG | 52x52 | no-bg | 1133 |
| `2268:9016` | Orb | `public/assets/icons/ask-ai-orb.svg` | SVG | 56x56 |  | 1486 |
| `2240:1866` | sparkle | `public/assets/icons/sparkle-white.svg` | SVG | 8x8 |  | 536 |
| `2221:1128` | Icon | `public/assets/industries/icon-healthcare.svg` | SVG | 56x56 | no-bg | 4370 |
| `2221:1140` | Icon | `public/assets/industries/icon-fintech.svg` | SVG | 56x56 | no-bg | 1963 |
| `2221:1153` | Icon | `public/assets/industries/icon-cybersecurity.svg` | SVG | 56x56 | no-bg | 2804 |
| `2221:1166` | Icon | `public/assets/industries/icon-manufacturing.svg` | SVG | 56x56 | no-bg | 3636 |
| `2221:1181` | Icon | `public/assets/industries/icon-agritech.svg` | SVG | 56x56 | no-bg | 2058 |
| `2221:1195` | Icon | `public/assets/industries/icon-government.svg` | SVG | 56x56 | no-bg | 2541 |
| `2221:1209` | Icon | `public/assets/industries/icon-retail.svg` | SVG | 56x56 | no-bg | 2696 |
| `2221:1222` | Icon | `public/assets/industries/icon-logistics.svg` | SVG | 56x56 | no-bg | 2551 |
| `2221:1236` | Icon | `public/assets/industries/icon-education.svg` | SVG | 56x56 | no-bg | 2052 |
| `2214:982` | AI Hero Video – vector + Healthcare AI (GIF loop, 1920x832), edited 2026-12-30, see note above | `public/assets/hero/hero-ai-core-bg.png` | PNG | — | image c8196cee21 | 168518 |
| `2221:1124` | 01 Healthcare | `public/assets/industries/healthcare.jpg` | JPG | — | image bf7c8f3703 | 101205 |
| `2221:1136` | 02 FinTech | `public/assets/industries/fintech.jpg` | JPG | — | image e30e00e614 | 77501 |
| `2221:1149` | 03 Cybersecurity | `public/assets/industries/cybersecurity.jpg` | JPG | — | image 888a9d57d4 | 209479 |
| `2221:1162` | 04 Manufacturing | `public/assets/industries/manufacturing.jpg` | JPG | — | image e388177360 | 169487 |
| `2221:1177` | 05 AgriTech | `public/assets/industries/agritech.jpg` | JPG | — | image d48cc67261 | 282020 |
| `2221:1191` | 06 Government | `public/assets/industries/government.jpg` | JPG | — | image 4810280aa7 | 190489 |
| `2221:1205` | 07 Retail | `public/assets/industries/retail.jpg` | JPG | — | image 39dab987a0 | 171485 |
| `2221:1218` | 08 Logistics | `public/assets/industries/logistics.jpg` | JPG | — | image a02426addd | 301247 |
| `2221:1232` | 09 Education | `public/assets/industries/education.jpg` | JPG | — | image 15198927f3 | 72301 |
| `2240:1833` | Post / featured | `public/assets/insights/featured.jpg` | JPG | — | image ea041b54a3 | 65030 |
| `2240:1844` | Image | `public/assets/insights/post-llm-faqs.jpg` | JPG | — | image 4064000a23 | 92325 |
| `2240:1853` | Image | `public/assets/insights/post-ai-agents.jpg` | JPG | — | image d7e2e54be7 | 80718 |

## Partnership section (from metamindsystem.com, 2026-12-31, not from Figma)
| Asset | Source on the live site |
|---|---|
| `public/assets/partnership/mou-signing.jpg` | `Metamind.da137249.jpg`, 1800x1200, re-saved |
| `public/assets/partnership/logo-metamind.png`, `logo-bel.png`, `logo-persistent.png` | `MoU.1fe976f0.jpg`, one strip cut into three; white background, so use on white only |

## Customer logos (from metamindsystem.com, 2026-12-31, not from Figma)
| Asset | Source on the live site |
|---|---|
| `public/assets/customers/bel.png`, `samarthgad.png`, `kumbh-2025.png`, `maharashtra.png` | The logo files of the customers slider, re-saved |
| `public/assets/customers/delhi.png` | Same, with a stray orange line in one corner removed |
| `public/assets/customers/persistent.png` | The symbol cut from `partnership/logo-persistent.png` |

## Land records (from metamindsystem.com, 2026-12-31, not from Figma)
| Asset | Source on the live site |
|---|---|
| `public/assets/land-records/digital-mapping.jpg` | `Digitisation-of-Land-Records.7a7a58d0.jpg` from metamindsystem.com/digital-mapping, 1013x673, re-saved smaller |

## Kumbh 2025 (from metamindsystem.com, 2026-12-31, not from Figma)
| Asset | Source on the live site |
|---|---|
| `public/assets/kumbh/tent-city.jpg` | `Magh-Mela-3.0cd23b3f.jpg`, 1280x720, re-saved smaller |
| `public/assets/kumbh/lost-found-centre.jpg` | `Magh-Mela-1.549c656a.jpg`, 1280x720, re-saved smaller |
| `public/assets/kumbh/inauguration-1.jpg` to `-3.jpg` | `About.916ec816.png`, one collage cut into three, only 300 px wide each. Its rounded corners are filled white, so keep the rounded frames |

## Team and About photos (`public/assets/team/`, from metamindsystem.com, 2026-12-31, unchanged)
| File | Source |
|---|---|
| `hrishikesh-kinikar.jpg` | `HrishikeshKinikar.de4c979e.jpg`, 400x400 |
| `shashank-patil.jpg` | `ShashakPatil.e1dc0351.jpg`, 536x536 |
| `software-development.jpg` | `team-2.9b95719a.jpg`, 281x315 |
| `programming-languages.jpg` | `team-3.0321347c.jpg`, 281x314 |

## WorkFusion (`public/assets/workfusion/`, 2026-12-31)
| File | Source |
|---|---|
| `workfusion-promo-1080p.mp4`, `workfusion-promo-720p.mp4` | The owner's local copies; the 1080p file has the same size as the one on metamindsystem.com/workfusion. 80 seconds, captions in the picture |
| `demo-poster.jpg` | Closing frame (1:18) of that video |
| `workfusion-hrms-brochure.pdf` | `metamindsystem.com/assets/img/WorkFusionBrochure.pdf`, unchanged |
| `branch-geofence.webp`, `add-employee.webp`, `add-role.webp`, `leave-type.webp`, `shift-policy.webp`, `salary-component.webp` | Screenshots in the owner's product guide PDF, re-saved as WebP. The map needs its "© OpenStreetMap contributors" credit |

## Cyber Security photos (`public/assets/cyber-security/`, from metamindsystem.com/cyber-security, 2026-12-31, unchanged)
`team-1.jpg` to `team-3.jpg` are `about-image-1` to `-3`; `cloud.jpg`, `data.jpg` and `malware.jpg` are `cyber-security-1` to `-3`. All are only about 300 px wide, so keep them small.

## Fonts (`src/app/fonts/`, SIL Open Font License, from Fontsource 5.3.0)
| Family | Weights | Used for |
|---|---|---|
| Montserrat | 600, 700 | All titles: headings h1–h4 and the impact-strip title (owner decision 2026-12-22, replaces Rajdhani for titles; Fontsource 5.3.1) |
| Rajdhani | 600, 700 | Eyebrows, numbers, hero buttons, ribbons, the "AI · ANALYSING" chip, the testimonial counter, the footer wordmark |
| Nunito | 400 | Body paragraphs |
| Inter | 400, 500, 600, 700 | UI text: nav, buttons, chips, cards, form, footer |
| Playfair Display | 500 italic | Accent second line of light-section headings |

Rajdhani 500 and Nunito 500/600/700 were removed because the design doesn't use them.

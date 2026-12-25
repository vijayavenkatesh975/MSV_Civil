# MSV Construction — Test & Performance Report

**Date**: 2026-12-25
**Build Verified**: `npm.cmd run build` (`tsc && vite build && node sitemap.mjs`) — Passed (`0` errors, `0` chunk warnings).

## 1. Bundle Size Optimization (Before vs. After)
| Metric | Baseline (`src/` rebuild) | Final Optimized Build |
| :--- | :--- | :--- |
| Main Entry JS (`index-*.js`) | `621.78 kB` (`203.58 kB` gzip) | `73.29 kB` (`23.19 kB` gzip) — **88% reduction** |
| Main Entry CSS (`index-*.css`) | `51.21 kB` (`15.26 kB` gzip) | `42.63 kB` (`13.99 kB` gzip) |
| Lazy/Split Chunks | `Enquiry` (`3.18 kB`), `frames` (`4.61 kB`), `Extras` (`10.53 kB`) | `react-vendor` (`308.63 kB`), `motion-lib` (`138.41 kB`), `swiper` (`102.83 kB`), `Extras` (`10.76 kB`), `frames` (`7.43 kB`), `Enquiry` (`3.23 kB`), `ProjectsCarousel` (`1.36 kB`), `Lightbox` (`0.47 kB`) |

## 2. Lighthouse Audit (Mobile Emulation, `http://127.0.0.1:4198/`)
| Category / Metric | Initial Baseline (rebuilt `src/`) | Final Optimized Build |
| :--- | :--- | :--- |
| **Performance** | `83 / 100` | **`96 / 100`** |
| **Accessibility** | `100 / 100` | **`100 / 100`** |
| **Best Practices** | `100 / 100` | **`100 / 100`** |
| **SEO** | `100 / 100` | **`100 / 100`** |
| First Contentful Paint (FCP) | `0.9 s` | `0.9 s` |
| Largest Contentful Paint (LCP) | `4.0 s` | `2.8 s` |
| Total Blocking Time (TBT) | `240 ms` | **`20 ms`** |
| Speed Index | `2.7 s` | **`1.6 s`** |
| Cumulative Layout Shift (CLS) | `0.001` | **`0.001`** |

*(Note: Prior historical `.local/lhr.json` from Codex's earlier snapshot before optimizations recorded Performance `56/100` and LCP `5.4s`.)*

## 3. Automated Playwright Suites (Microsoft Edge)
1. **`node check.mjs`** — **PASSED (`Passed 9`)**
   - Verified desktop (`1440×900`) and mobile (`390×844`) zero horizontal overflow, dark/light theme persistence, English/Tamil switching & persistence, hero touch swipe & arrow navigation, Swiper projects carousel drag, 7-step interactive blueprint stage switcher (mouse, keyboard ArrowRight, buttons), ScrollTrigger `.elevation` line-draw, reduced-motion gallery lightbox keyboard navigation, all 9 project pages & image decoding, full construction WhatsApp enquiry, online planning 11-field WhatsApp enquiry (EN & TA), 404 route, and zero console/page errors.
2. **`node construction-check.mjs`** — **PASSED (all 9 projects × desktop & mobile)**
   - Verified `dist/images/projects/project-01..09/animation/completed.jpeg` byte-for-byte equality with `building assets/Building 1..9.jpeg`.
   - Verified scrolling forward through all 16 stages (`1`–`16`) and reversing back to stage `5` on both `1366×850` desktop and `390×844` mobile for every project, with `>= 15` distinct rendered canvas states per project.
   - Verified Skip Animation -> Stage 16 (`completed.jpeg` `opacity: 1`), Replay -> Stage 1, interactive `.build-nav` stage clicks (`data-stage="9"`), and per-project `/animation/` network resource isolation.
3. **`node business-check.mjs`** — **PASSED**
   - Verified all 9 project cards, all 6 project category/BHK filters (`9, 3, 4, 3, 4, 3`), heart shortlist toggle & `/shortlist` persistence, clipboard link sharing, `/tools` land converter (`2400 sq ft = 1 Ground`) & plot visualizer (`40 × 60 = 2400`), construction checklist WhatsApp export, `/contact?service=4` callback request, `/faq` accordion, and `.vcf`, `.png`, `.pdf` downloads on `/contact-card`.
4. **`node scroll-check.mjs`** — **PASSED (`143–144 FPS`, `p95: 7 ms`)**
   - Verified smooth ambient gradient transitions on both desktop (`1440×900`) and mobile (`390×844`) in dark and light themes with zero horizontal overflow.
5. **`.local/qa-check.mjs`** — **PASSED**
   - Verified interactive `.build-nav` stage jumps, `#project-details` quick-jump, `/tools`, `/contact-card`, `/contact/planning` mobile layout, and captured desktop & mobile visual QA screenshots (`home-desktop.png`, `project02-stage09.png`, `project02-stage14.png`, `tools-desktop.png`, `card-desktop.png`, `planning-mobile.png`) with zero console/page errors.
6. **Live Render Verification (`.local/live-check.mjs` against `https://msv-construction-c4eh.onrender.com`)** — **PASSED**
   - Verified live deployment serving `index-3PW_c7K3.js` (`200 OK`), `/sitemap.xml` (`200 OK`), `/robots.txt` (`200 OK`), all 9 `/projects/project-01..09` routes (`[data-ready="true"]`, `.spec`, `.build-nav` stage jump), `/tools`, `/contact-card`, `/shortlist`, `/faq`, `/contact/planning`, and mobile `390×844` layout with `0` console/page errors and `0` failed assets.

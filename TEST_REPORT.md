# MSV Construction — Test & Performance Report

**Date**: 2026-12-25
**Build Verified**: `npm.cmd run build` (`tsc && vite build && node sitemap.mjs`) — Passed (`0` errors).

## 1. Bundle Size Breakdown (Latest Build)
| Chunk | Size (Minified) | Gzip | Scope |
| :--- | :--- | :--- | :--- |
| `index-*.js` (main entry) | `79.93 kB` | `24.55 kB` | Homepage & app shell (`87%` smaller than `621.78 kB` baseline) |
| `react-vendor-*.js` | `308.63 kB` | `97.52 kB` | React & React Router |
| `motion-lib-*.js` | `138.41 kB` | `51.24 kB` | Lenis + GSAP (dynamically loaded after hydration) |
| `swiper-*.js` | `102.83 kB` | `31.06 kB` | Lazy-loaded Carousel & Lightbox |
| `Enquiry-*.js` | `34.08 kB` | `8.70 kB` | Lazy-loaded 7-section EN/TA Enquiry & Plot Preview |
| `threeDiorama-*.js` + `three-vendor-*.js` | `15.00 kB` + `544.86 kB` | `5.16 kB` + `134.27 kB` | Strictly isolated & lazy-loaded only on `/projects/:slug` |
| `Extras-*.js` | `11.73 kB` | `4.09 kB` | Lazy-loaded `/tools`, `/shortlist`, `/faq`, `/contact-card` |
| `frames-*.js` | `7.43 kB` | `3.18 kB` | 2D Canvas fallback renderer |

## 2. Lighthouse Audit (Mobile Emulation, `http://127.0.0.1:4198/`)
| Category / Metric | Baseline (`src/` rebuild) | Latest Optimized Build |
| :--- | :--- | :--- |
| **Performance** | `83 / 100` | **`96 / 100`** |
| **Accessibility** | `100 / 100` | **`100 / 100`** |
| **Best Practices** | `100 / 100` | **`100 / 100`** |
| **SEO** | `100 / 100` | **`100 / 100`** |
| First Contentful Paint (FCP) | `0.9 s` | `1.1 s` |
| Largest Contentful Paint (LCP) | `4.0 s` | `2.8 s` |
| Total Blocking Time (TBT) | `240 ms` | **`20 ms`** |
| Speed Index | `2.7 s` | **`1.6 s`** |
| Cumulative Layout Shift (CLS) | `0.001` | **`0.001`** |

## 3. Automated Playwright Suites (Microsoft Edge)
1. **`node check.mjs`** — **PASSED (`Passed 9`)**
   - Verified desktop (`1440×900`) & mobile (`390×844`) zero horizontal overflow (including Tamil planning form after chip selection), theme & EN/TA persistence, hero swipe, carousel drag, 7-step blueprint switcher, `.elevation` ScrollTrigger, lightbox keyboard navigation, **Main Project Features** (`.feature-card` >= 3 on all 9 projects), **Srinivasan** presence, Full Construction enquiry (`plotLength`/`plotWidth`, `.integrated-plot`, WhatsApp URL), Online Planning enquiry (dropdowns, Vastu, room chips, Tamil message), and 404 route.
2. **`node construction-check.mjs`** — **PASSED (all 9 projects × desktop & mobile)**
   - Verified `completed.jpeg` byte-for-byte match against `building assets/Building 1..9.jpeg`, WebGL 3D rendering across all 16 stages (`1..16` + reverse to `5`, `>= 15` distinct canvas captures), Skip to Stage 16 (`opacity === "1"`), Replay to Stage 1, `.build-nav` interactive stage navigation, and `/animation/` per-project resource isolation.
3. **`node business-check.mjs`** — **PASSED**
   - Verified all 9 project cards, filters, shortlist, clipboard sharing, `/tools` land converter & plot preview, checklist WhatsApp link, `/contact?service=4` callback request, `/faq`, and `.vcf`, `.png`, `.pdf` downloads.
4. **`node scroll-check.mjs`** — **PASSED (`143–144 FPS`, `p95: 7.0–7.1 ms`)**
   - Verified smooth ambient gradient transitions across desktop and mobile in dark and light themes.
5. **`.local/qa-check.mjs`** — **PASSED**
   - Captured and visually inspected desktop & mobile screenshots for home, Three.js 3D stages (`02`, `05`, `09`, `14`), Main Project Features cards, Full Construction enquiry with integrated plot preview, tools, visiting card (`Srinivasan`), and Tamil mobile planning.

# MSV Construction — Master Requirements Specification (Reconstructed)

> [!NOTE]
> The original 30-section master specification document and separate miniature architectural reference image from the previous session were not present as files in `C:\Vijay\Workspace\Civil`. Per the Full Autonomous Execution Authorization, this document reconstructs the active requirements from the user's prompts, `src/company.json`, `src/projects.json`, `README.md`, `.local/reference.jpg`, `.local/stages.png`, and the existing codebase. Unrecoverable items from the missing 30-section text are explicitly marked.

## 1. Project Identity & Architecture
- **Business**: MSV Construction (independent civil engineering business).
- **Architecture**: Frontend-only React + TypeScript + Vite static SPA (`npm ci && npm run build`, output `dist/`). No backend, database, authentication, paid APIs, or payment gateways.
- **Languages**: Bilingual English (default) and natural Tamil (`localStorage` persisted).
- **Themes**: Dark (default) and Light (`localStorage` persisted).
- **Local Folder / Package / Repo / Service**:
  - Intended package & repo name: `msv-civil` / `https://github.com/vijayavenkatesh975/MSV_Civil`
  - Existing Render service URL: `https://msv-construction-c4eh.onrender.com` (keep until a renamed `msv-civil` URL is confirmed).

## 2. Confirmed Business & Unconfirmed Information Policy
- **Confirmed**:
  - Business name: `MSV Construction`
  - WhatsApp: `+919380614590` (`https://wa.me/919380614590?text=...`)
  - Phone in existing `src/company.json`: `+919380614590` (kept as configured in `company.json`; note: voice call confirmation should be verified separately by business owner if a different number is desired).
  - Services: AutoCAD floor plans, Building construction, Site supervision, Online Planning & Design (remote 2D floor plans & drawings).
  - Personal meetings by prior arrangement.
- **Keep Empty / Null / Disabled Until Confirmed (Do Not Fabricate)**:
  - Engineer name, photo, qualifications, exact years of experience (`null`), background, expertise, philosophy, construction service areas (`[]`), office address, email address, professional certifications, testimonials/reviews.
  - Renovation (`false`) and Consultation (`false`) remain disabled unless confirmed.

## 3. Nine Completed Building Projects (Confirmed Specs)
- **Project 01** (`Building 1.jpeg`): 3 BHK individual duplex residence, 1 floor and terrace, Land area 1,200 sq. ft. (half ground).
- **Project 02** (`Building 2.jpeg`): 2 BHK apartments, Area 2,400 sq. ft., 2 floors and terrace, dedicated full ground-floor parking, lift available.
- **Project 03** (`Building 3.jpeg`): 2 BHK residential building, Area 2,000 sq. ft., 2 floors and terrace.
- **Project 04** (`Building 4.jpeg`): 2 BHK residential building, Area 1,500 sq. ft., 2 floors and terrace (homepage hero).
- **Project 05** (`Building 5.jpeg`): Duplex bungalow, internal staircase, Area 1,200 sq. ft., 1 floor and terrace.
- **Project 06** (`Building 6.jpeg`): 3 BHK duplex bungalow, Area 2,200 sq. ft.
- **Project 07** (`Building 7.jpeg`): 2 BHK apartments, Area 2,400 sq. ft., 2 floors and terrace.
- **Project 08** (`Building 8.jpeg`): 3 BHK duplex bungalow, internal staircase, Area 1,800 sq. ft., 1 floor and terrace.
- **Project 09** (`Building 9.jpeg`): Residential apartments, Area 1,800 sq. ft., 2 floors and terrace.
- Use neutral label **Area** for Projects 02–09; preserve original photographs, architecture, colours, signage, and Tamil text.

## 4. Signature 16-Stage Construction Lifecycle Visualization
- Project-specific scroll-driven miniature architectural diorama for every project (`project-01` through `project-09`), aligned to each building's real silhouette, floors, proportions, openings, balconies, roofs, and finishes, culminating in the unmodified completed photograph (`completed.jpeg`).
- **16 Stages**:
  1. Empty land and site preparation
  2. Soil excavation
  3. Steel reinforcement and footing preparation
  4. Foundation concrete and plinth
  5. Vertical reinforcement and columns
  6. Structural beams and slabs
  7. Floor-by-floor construction
  8. Brickwork and wall formation
  9. Staircase and confirmed special features (lift / internal stairs / architectural details)
  10. Roof and terrace construction
  11. Conceptual utility preparation (water & power)
  12. Grey cement plastering
  13. White coating and primer
  14. Exterior painting
  15. Doors, windows, railings, gates and final finishing
  16. Transition into the genuine completed building photograph
- Controls: forward/reverse scroll sync, current stage & progress indicator, optional stage navigation, Skip Animation, Replay Animation, mobile touch support, reduced-motion fallback, immediate access to project details & WhatsApp enquiry, clear conceptual disclaimer.
- Asset isolation: never load all 9 animations simultaneously; load only the active project's assets.

## 5. Visual Design & Palette
- Inspiration: ZeBeyond engineering platform aesthetic (architectural, high-craft, crisp monochrome + subtle blueprint & RGB accents).
- Distribution: ~75% monochrome, ~20% neutral/pastel surfaces, ~5% RGB accents.
- Dark: `#000000`, `#0A0A0A`, `#141414`, `#242424`, `#404040`.
- Light: `#FFFFFF`, `#FAFAFA`, `#F5F5F5`, `#E5E7EB`, `#D1D5DB`.
- RGB accents: `#FF4757`, `#00E676`, `#2979FF`, `#00D4FF`, `#A855F7`.
- Pastel surfaces: `#FCE8E8`, `#E2F5EA`, `#E4EEFF`, `#E8E4F8`, `#F5EFE6`.
- Key UX touches: cinematic MSV logo intro, full-screen architectural hero, kinetic typography, blueprint SVG line-drawing, scroll-triggered storytelling, shared-element / curtain-style transitions, magnetic pills, desktop cursor light, theme transitions, ambient scroll lighting, full-screen zoomable lightbox gallery.

## 6. Customer Engagement, Tools, Digital Visiting Card & SEO
- Requirement selector (`/contact`, `/contact/planning`, `?service=0..4`, `?project=...`), WhatsApp preview & handoff (never auto-sent).
- Project filters (All, Apartments, Duplex residences, Bungalows, 2 BHK, 3 BHK), favourites shortlist (`/shortlist`), native share / copy fallback.
- Planning tools (`/tools`): Land converter (sq ft, sq m, cents, grounds, acres), interactive rectangular plot visualizer with facing direction, 9-item construction checklist + WhatsApp export.
- FAQ (`/faq`), downloadable PDF portfolio (`/portfolio.pdf`), trust & handover agreement sections.
- Digital visiting card (`/contact-card`): MSV branding, WhatsApp, Call, Copy number, `.vcf` download (`/MSV.vcf`), Share card, Download PNG card (`/MSV.png`), QR code (`/qr.png`), EN/TA, Dark/Light.
- SEO: Unique per-route `<title>`, `<meta description>`, canonical URLs, Open Graph + WhatsApp previews, `sitemap.xml`, `robots.txt`, JSON-LD structured data, Search Console & custom domain instructions in `README.md`.

## 7. Performance, Testing & Deployment Targets
- Targets: Lighthouse Performance `90+`, Accessibility `95+`, Best Practices `95+`, SEO `95+`, LCP `<= 2.5s` where achievable.
- Verification: Playwright tests across desktop & mobile viewports, all 9 project routes & 16 stages, zero console/page errors, GitHub push (`main`), Render deployment verification.

## 8. Unrecoverable Items (From Missing 30-Section File)
- Exact numbering/titles of the original 30 individual sections and any custom microcopy or section-specific wording beyond what is captured in the codebase and current prompt.
- Separate miniature architectural reference image (reconstructed using `.local/stages.png`, `.local/reference.jpg`, and the existing `frames.ts` + `layers.json` pipeline).

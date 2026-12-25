# Animation Status — 16-Stage Construction Visualizations

## Architecture
- **Engine**: Project-specific 2.5D architectural cutaway + photo-registered SVG mask renderer (`src/frames.ts`, `src/Construction.tsx`) backed by per-project `layers.json` (`outline`, `ground`, `posts`, `slabs`, `openings`, `roof`, `finish`, `feature`) and `completed.jpeg`.
- **Stage Delivery**: Desktop preloads a sliding window of pre-rendered WebP stages (`stage-01.webp`–`stage-15.webp`) and blends smoothly to `completed.jpeg` at Stage 16; mobile renders live from `frames.ts` + `completed.jpeg`; reduced-motion renders the genuine completed photograph directly.
- **Asset Isolation**: Verified per-project dynamic loading ensures navigating to `/projects/project-XX` only loads `/animation/` resources for `project-XX`.

## Upgrades Completed
1. **Desktop & Mobile Synchronization**: Regenerated all `9 × 15 = 135` `stage-01.webp`–`stage-15.webp` files via `prepare-stages.mjs` from the upgraded `src/frames.ts`.
2. **Perspective-Matched Diorama Soil & Plinth Base**: Replaced the fixed rectangle + stray ground line with a custom extruded earth cutaway and poured concrete plinth directly tracing each project's `ground` polyline, grounded consistently across construction stages.
3. **Photo-Specific Footing & Column Placement**: Parsed `data.posts` so excavation pits (Stage 2), steel rebar cages (Stage 3), starter dowels (Stage 4), and rising RCC columns/beams (Stages 5–7) align to each building's real column positions.
4. **Integrated Structural Features & MEP**: Integrated lift shaft core (`project-02`) and internal cutaway staircase (`project-05`, `project-08`) into Stage 9, integrated water/power MEP risers & conduits onto the building structure in Stage 11, and removed the `destination-out` roof cutout and dark finish mask artifacts during brickwork/plaster stages.
5. **Interactive Stage Navigation & Quick Specs Link**: Added clickable `01`–`16` stage navigation buttons in `src/Construction.tsx` alongside Skip, Replay, and a `#project-details` quick-jump link.

## Per-Project Status

| Project | Feature Type (`layers.json`) | 16 Stages Mapped | Desktop & Mobile Status |
| :--- | :--- | :--- | :--- |
| `project-01` | `openings` (arched window, blue glass strip, black & gold gate) | Yes (`stage-01..15.webp` + `completed.jpeg`) | Upgraded & synced |
| `project-02` | `lift` (corner apartments, full ground-floor parking, lift) | Yes (`stage-01..15.webp` + `completed.jpeg`) | Upgraded & synced (lift core highlight) |
| `project-03` | `openings` (central patterned panel, horizontal bands, grille) | Yes (`stage-01..15.webp` + `completed.jpeg`) | Upgraded & synced |
| `project-04` | `openings` (brown corner frame, stepped balconies, slatted gate) | Yes (`stage-01..15.webp` + `completed.jpeg`) | Upgraded & synced |
| `project-05` | `stairs` (duplex bungalow, internal staircase, jali screen) | Yes (`stage-01..15.webp` + `completed.jpeg`) | Upgraded & synced (internal stairs highlight) |
| `project-06` | `openings` (curved window bay, arch, decorative balusters, gate) | Yes (`stage-01..15.webp` + `completed.jpeg`) | Upgraded & synced |
| `project-07` | `openings` (vertical window bays, open columned ground level) | Yes (`stage-01..15.webp` + `completed.jpeg`) | Upgraded & synced |
| `project-08` | `stairs` (duplex bungalow, rounded bay, internal stairs, curved gate) | Yes (`stage-01..15.webp` + `completed.jpeg`) | Upgraded & synced (internal stairs highlight) |
| `project-09` | `openings` (central arch, tiled roof edges, blue columns) | Yes (`stage-01..15.webp` + `completed.jpeg`) | Upgraded & synced |

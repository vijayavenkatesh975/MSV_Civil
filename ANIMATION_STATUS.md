# Animation Status — 16-Stage 3D Construction Visualizations

## Architecture
- **Engine**: Lazy-loaded **Three.js WebGL 3D Architectural Diorama Engine** (`src/threeDiorama.ts`, `src/Construction.tsx`) with per-project 3D building geometry, procedural textures (soil, running-bond clay bricks, cement plaster), directional sunlight + soft shadows (`PCFSoftShadowMap`), hemisphere ambient fill, and 16 synchronized camera perspective keyframes (`CatmullRom`/smoothstep interpolation).
- **Fallback & Reduced Motion**: Honest automatic fallback to the photo-registered 2D Canvas sequence (`src/frames.ts` + `layers.json`) when WebGL is unavailable; `prefers-reduced-motion: reduce` displays the genuine completed photograph directly.
- **Asset Isolation**: `three-vendor` and `threeDiorama` never load on `/`. Navigating to `/projects/project-XX` loads only `threeDiorama` + that project's `completed.jpeg`.

## 16 Camera Perspectives & Construction Stages
1. Land preparation — Elevated aerial view (cutaway soil block, survey pegs, chalk lines, grid)
2. Soil excavation — Isometric depth view (recessed 3D footing pits & foundation trenches)
3. Steel reinforcement — Close 3/4 view (PCC pads, 3D rebar mesh mats, starter cages & stirrups)
4. Foundation & plinth — Elevated corner view (poured 3D concrete plinth slab)
5. Vertical columns — Low 3/4 view (3D concrete columns rising with exposed rebar)
6. Beams & slabs — Structural framework view (columns, perimeter beams, floor slabs)
7. Rising floors — Gradually elevated climb (floor-by-floor upper frame assembly)
8. Brickwork — Front & side corner view (3D running-bond clay brick walls)
9. Staircase & special features — Cutaway feature view (translucent walls showing lift shaft / internal stairs / balconies)
10. Roof & terrace — Elevated rooftop view (parapets, headroom tower, pergolas, sloped canopies)
11. Water & power preparation — Conceptual close-up (blue water risers, overhead tank, amber electrical conduits)
12. Cement plaster — Exterior 3/4 view (grey trowel plaster texture)
13. White primer — Smooth exterior view (white primer coat)
14. Exterior paint — Gradual architectural pan (project-specific authentic exterior colour palette)
15. Final finishing — Street-level view (reflective glass windows, balcony railings, compound wall & gate)
16. Completed photograph — Original photo angle (smooth opacity blend into unmodified `completed.jpeg`)

## Per-Project 3D Configuration Status

| Project | Footprint (`W × D`) | Floors / Structure | Special Features | Status |
| :--- | :--- | :--- | :--- | :--- |
| `project-01` | `5.6 × 4.5` (1,200 sq. ft. land) | 2 levels (1 floor + terrace) | Left bay window, tall blue glass stairwell, sloped terracotta roofs, arched black & gold gate | Verified (desktop & mobile) |
| `project-02` | `6.6 × 7.4` (2,400 sq. ft.) | 3 levels (stilt + 2 floors + terrace) | Full ground parking, 3D lift shaft & car, corner cladding tower, rooftop pergola, teak slatted gate | Verified (desktop & mobile) |
| `project-03` | `7.0 × 6.2` (2,000 sq. ft.) | 3 levels (stilt + 2 floors + terrace) | Central dark brown spine, burnt orange pilasters, cream wings, black vertical grille | Verified (desktop & mobile) |
| `project-04` | `5.8 × 6.0` (1,500 sq. ft.) | 3 levels (stilt + 2 floors + terrace) | Corner signboard tower, terracotta accent band, stepped balconies, slatted gates | Verified (desktop & mobile) |
| `project-05` | `5.4 × 4.8` (1,200 sq. ft.) | 2 levels (stilt + 1 floor + terrace) | Dusty pink upper balcony, internal 3D staircase, projecting right box, steel slatted gate | Verified (desktop & mobile) |
| `project-06` | `7.2 × 6.2` (2,200 sq. ft.) | 2 levels (duplex villa + terrace) | Wide facade, terracotta roofs, right bay tower, arched black & gold gate | Verified (desktop & mobile) |
| `project-07` | `6.8 × 7.2` (2,400 sq. ft.) | 3 levels (stilt + 2 floors + terrace) | Open stilt ground, central turquoise bay, slate-blue flanking bands, rooftop pergola | Verified (desktop & mobile) |
| `project-08` | `6.2 × 5.6` (1,800 sq. ft.) | 2 levels (1 floor + terrace) | Internal 3D staircase, terracotta canopies, rooftop pergola fins, curved gate | Verified (desktop & mobile) |
| `project-09` | `5.6 × 6.6` (1,800 sq. ft.) | 3 levels (stilt + 2 floors + terrace) | Sky-blue facade, paired white pilasters, continuous terracotta canopies | Verified (desktop & mobile) |

# MSV Construction

An English and Tamil civil engineering portfolio. Visitors can browse nine completed building photographs, zoom, share project links, call the engineer or prepare a WhatsApp enquiry. The static frontend has no database, admin portal or message delivery service. Only language and theme preferences are saved. The visitor sends the message in WhatsApp.

## Run locally

Install Node.js 22.12 or later with npm and Git. Open a terminal in the repository folder. Run these commands in order.

    npm ci
    npm run dev

Open the local URL printed by Vite. Press Ctrl+C to stop. Run the following before committing changes.

    npm run build
    npm test

The build runs TypeScript, generates dist with Vite and writes project-specific HTML. The Playwright smoke test uses installed Microsoft Edge and port 4173. It intercepts the enquiry popup without contacting customers. It expects the initial nine-project fixture, labelled example specifications and the current phone number. Update check.mjs when those change. Screenshots are ignored by Git.

## Where things live

- src/main.tsx contains React Router pages, navigation, galleries, bilingual text and motion. React, TypeScript, Tailwind, GSAP ScrollTrigger, Lenis, Motion, Swiper and Lucide run in the browser.
- src/Enquiry.tsx builds and previews WhatsApp messages locally.
- src/company.json holds the business details. Set phone with + and country code. Set whatsapp using digits only including country code. Set experience to the verified minimum shown with a plus sign, or zero to hide the counter. Set hero to the chosen project slug. Add optional profile fields only after verification.
- services in company.json accepts pairs such as [["Planning","திட்டமிடல்"]]. An empty list shows a discussion prompt. The examples list is unpublished.
- For bilingual copy edit the English first and Tamil second in t() calls in the two TSX files. The timeline uses pairs for both titles and explanations. Save as UTF-8.
- src/style.css defines Tailwind theme aliases, monochrome tokens, pastel surfaces, lighting, breakpoints and animation timing. index.html includes the short opening sequence. Keep reduced-motion fallbacks when changing effects.

## Add photographs

1. Keep originals in the local, ignored building assets folder. Review signage, location details and permissions before sharing. Export an upright WebP copy without GPS metadata. Keep the full frame and original proportions.
2. Create public/images/projects/project-10 and put front.webp inside it.
3. Add a comma after the previous object in src/projects.json and append the following object before the closing bracket.

    {"slug":"project-10","images":["/images/projects/project-10/front.webp"]}

Remove the example object when adding verified floors and bhk. Sample specifications are illustrative only. Phone and WhatsApp details are on /contact, with project context passed via the project query parameter. Stage illustrations are in src/Stage.tsx and animation rules in src/motion.css.

The first nine folders correspond to Building 1 through Building 9. No files were grouped. Add further paths to images only when confirmed to show the same building. The first image is the cover. Optional small is the path to a 640 pixel wide cover and width is the original cover width in pixels. If replacing a cover update both or omit both. Keep at least one project and one photo per entry.

Use unique lowercase slugs with hyphens. Keep the slug unchanged to preserve shared links. By default project numbers follow array order. Optional title, location, buildingType, bhk, plotArea, builtUpArea, floors, liftAvailable, completionYear and description may be omitted or null. Include units in area values. Use true or false for confirmed lift availability. Update the homepage social image in index.html if changing the hero.

## GitHub and Render

The GitHub repository is public. Never commit private originals, customer details or secrets. Review changes using git status, git add with individual paths and git diff --cached. Commit using git commit -m followed by a quoted description, then git push origin main.

After business approval, connect GitHub in Render and create a Static Site from vijayavenkatesh975/Civil on main. Use render.yaml as a Blueprint or set build command npm ci && npm run build, publish directory dist, and rewrite /* to /index.html for client routing. Select automatic deployment on commit when ready. Creating the site can make it public immediately.

Set SITE_URL to the full public HTTPS origin and rebuild for absolute social previews and sitemap.xml. The build also recognizes RENDER_EXTERNAL_URL. Verify robots.txt, sitemap.xml, direct project URLs such as /projects/project-04, and native WhatsApp and call handoff on a real phone before announcing. No paid API or secret is required.
Project entries can include exterior (three English/Tamil pairs), story (English/Tamil pair), specifications (items with bilingual label and value pairs), and milestones (items with date and bilingual title). When milestones are absent, visitors see a clearly labelled general process instead of project history.

## Project construction sequences

Each projects.json animation path points to one building directory. completed.jpeg is the unmodified photograph, verified against the corresponding local Building N.jpeg. Keep published copies free of sensitive metadata. Retain permission for visible signage. The original building assets folder is local only.

The seven SVG paths in layers.json use a normalized 300 by 300 photo plane. Trace each new building separately. The outline, ground, posts, slabs, openings, roof and finish paths are illustration masks only. They cannot establish actual construction details or dates. Omit animation on projects without artwork.

For a new animation, copy the approved JPEG, trace the paths and run node prepare-stages.mjs with Node 22.13+ and Edge installed. This regenerates the ten WebP stages for every configured project. Back up custom artwork first. To use manual frames, list ten transparent, equally sized, full-frame WebP filenames in order under frames in layers.json. Mobile and missing frames use the traced Canvas version. Reduced motion shows the photo directly. Keep the animation path aligned with the project cover.

Run npm run build followed by node construction-check.mjs for scroll, reverse, skip, replay, per-project request isolation and source comparisons. This last test requires the local originals. Run npm test for site regression coverage.

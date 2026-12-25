import fs from "node:fs";
import projects from "./src/projects.json" with { type: "json" };
import c from "./src/company.json" with { type: "json" };

const domain = process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || c.url;
const pages = [
  [
    "/",
    "Residential construction and online planning",
    "Explore completed buildings and discuss a construction project or 2D floor plan with Srinivasan, Civil Engineer at MSV Construction.",
  ],
  [
    "/contact",
    "Contact Srinivasan | Civil Engineer",
    "Call, request a callback or send construction requirements to Srinivasan, Civil Engineer at MSV Construction, through WhatsApp.",
  ],
  [
    "/contact/planning",
    "Online planning and design",
    "Request a 2D house plan remotely from Srinivasan, Civil Engineer at MSV Construction, and discuss drawings, revisions and pricing.",
  ],
  [
    "/tools",
    "Land and planning tools",
    "Convert land units, preview a rectangular plot and prepare a checklist for Srinivasan at MSV Construction.",
  ],
  [
    "/contact-card",
    "Digital visiting card — Srinivasan",
    "Save Srinivasan's MSV Construction contact details, view services and share the visiting card.",
  ],
  [
    "/shortlist",
    "Saved projects",
    "Review your saved building references and share them with the engineer.",
  ],
  [
    "/faq",
    "Frequently asked questions",
    "Find answers about construction, site availability, costs and remote drawing services.",
  ],
  ...projects.map((p) => [
    "/projects/" + p.slug,
    p.title,
    [
      p.category[0],
      p.bhk && p.bhk + " BHK",
      (p.areaKind ? "Land area " : "Area ") + p.squareFeet + " sq. ft.",
      p.exterior[0][0],
    ]
      .filter(Boolean)
      .join(" · "),
    p.images[0],
  ]),
];

const html = fs
  .readFileSync("dist/index.html", "utf8")
  .replace(/<title>[\s\S]*?<script>/, "<script>");

const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const schemaObj = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: c.brand,
  url: domain,
  telephone: c.phone,
  logo: new URL("/mark.svg", domain).href,
  ...(c.name
    ? {
        founder: {
          "@type": "Person",
          name: c.name,
          jobTitle: "Civil Engineer",
        },
      }
    : {}),
};
if (Array.isArray(c.areas) && c.areas.length > 0) {
  schemaObj.areaServed = c.areas;
}
const schema = JSON.stringify(schemaObj);
const heroProject = projects.find((p) => p.slug === c.hero) || projects[0];

for (const [path, label, desc, image] of pages) {
  if (!/^\/[a-z0-9/-]*$/.test(path)) throw Error(path);
  const url = new URL(path, domain).href;
  const title = esc(label + " | " + c.brand);
  const ogImage = new URL(image || heroProject.images[0], domain).href;
  const preload =
    path === "/"
      ? `<link rel="preload" as="image" fetchpriority="high" media="(max-width: 800px)" href="${heroProject.small}"><link rel="preload" as="image" fetchpriority="high" media="(min-width: 801px)" href="${heroProject.images[0]}">`
      : "";
  const meta = `<title>${title}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta property="og:site_name" content="${esc(c.brand)}"><meta property="og:title" content="${title}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:image" content="${ogImage}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${ogImage}"><script type="application/ld+json">${schema}</script>`;
  fs.mkdirSync("dist" + path, { recursive: true });
  fs.writeFileSync(
    "dist" + path + "/index.html",
    html.replace("</head>", preload + meta + "</head>"),
  );
}

fs.writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .map(([p]) => "<url><loc>" + new URL(p, domain).href + "</loc></url>")
      .join("") +
    "</urlset>",
);

const robotsPath = "dist/robots.txt";
const robots = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, "utf8") : "";
if (!robots.includes("Sitemap:")) {
  fs.appendFileSync(
    robotsPath,
    (robots.endsWith("\n") ? "" : "\n") +
      "Sitemap: " +
      new URL("/sitemap.xml", domain).href,
  );
}

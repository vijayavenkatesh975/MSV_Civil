import fs from "node:fs";
import projects from "./src/projects.json" with { type: "json" };
const domain = process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL;
if (domain) {
  const links = [
    "/",
    "/contact",
    "/contact/planning",
    ...projects.map(
      (p, i) => "/projects/" + (p.id || p.slug || "project-" + (i + 1)),
    ),
  ];
  fs.writeFileSync(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      links
        .map(
          (path) => "<url><loc>" + new URL(path, domain).href + "</loc></url>",
        )
        .join("") +
      "</urlset>",
  );
  fs.appendFileSync(
    "dist/robots.txt",
    "\nSitemap: " + new URL("/sitemap.xml", domain).href,
  );
}

const html = fs.readFileSync("dist/index.html", "utf8");
const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
for (const [i, p] of projects.entries()) {
  const slug = p.id || p.slug || "project-" + (i + 1);
  if (!/^[a-z0-9-]+$/.test(slug)) throw Error("Invalid project URL");
  const title =
    escapeHtml(
      p.title || p.name || "Project " + String(i + 1).padStart(2, "0"),
    ) + " | MSV Construction";
  const file = "dist/projects/" + slug;
  fs.mkdirSync(file, { recursive: true });
  const url = domain ? new URL(p.images[0], domain).href : p.images[0];
  fs.writeFileSync(
    file + "/index.html",
    html
      .replaceAll("MSV Construction</title>", title + "</title>")
      .replace('content="MSV Construction"', 'content="' + title + '"')
      .replace(
        /(property="og:image"\s+content=")[^"]+/,
        "$1" + escapeHtml(url),
      ),
  );
}
if (domain)
  fs.writeFileSync(
    "dist/index.html",
    html.replace(
      /(property="og:image"\s+content=")([^"]+)/,
      (_, prefix, path) => prefix + new URL(path, domain).href,
    ),
  );

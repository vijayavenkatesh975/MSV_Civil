import fs from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { chromium } from "playwright";
import projects from "./src/projects.json" with { type: "json" };
const browser = await chromium.launch({ channel: "msedge" });
try {
  const page = await browser.newPage();
  const source = stripTypeScriptTypes(fs.readFileSync("src/frames.ts", "utf8"));
  await page.addScriptTag({
    content: source.replace(
      "export function renderer",
      "window.renderBuilding = function renderer",
    ),
  });
  for (const project of projects.filter((p) => p.animation)) {
    const dir = "public" + project.animation;
    const paths = JSON.parse(fs.readFileSync(dir + "/layers.json", "utf8"));
    delete paths.frames;paths.feature=project.internalStairs?"stairs":project.liftAvailable?"lift":"openings";
    const jpeg = fs.readFileSync(dir + "/completed.jpeg").toString("base64");
    const files = await page.evaluate(
      async ({ paths, jpeg }) => {
        const img = new Image();
        img.src = "data:image/jpeg;base64," + jpeg;
        await img.decode();
        const canvas = document.createElement("canvas");
        const draw = window.renderBuilding(canvas, img, paths);
        return Array.from({ length: 15 }, (_, i) => {
          draw((i + 1) / 16);
          return canvas.toDataURL("image/webp", 0.93).split(",")[1];
        });
      },
      { paths, jpeg },
    );
    paths.frames = files.map((base64, i) => {
      const name = "stage-" + String(i + 1).padStart(2, "0") + ".webp";
      fs.writeFileSync(dir + "/" + name, Buffer.from(base64, "base64"));
      return name;
    });
    fs.writeFileSync(
      dir + "/layers.json",
      JSON.stringify(paths, null, 2) + "\n",
    );
    console.log(project.slug);
  }
} finally {
  await browser.close();
}

import assert from "node:assert/strict";
import fs from "node:fs";
import { preview } from "vite";
import { chromium } from "playwright";
import projects from "./src/projects.json" with { type: "json" };
const server = await preview({
  preview: { host: "127.0.0.1", port: 4195, strictPort: true },
});
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1366, height: 850 },
      isMobile: mobile,
      hasTouch: mobile,
    });
    page.setDefaultTimeout(4500);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const [i, project] of projects.entries()) {
      assert(
        fs
          .readFileSync("dist" + project.animation + "/completed.jpeg")
          .equals(
            fs.readFileSync("building assets/Building " + (i + 1) + ".jpeg"),
          ),
      );
      const url = "http://127.0.0.1:4195/projects/" + project.slug;
      await page.goto(url);
      await page.waitForSelector('[data-ready="true"]');
      const stages = await page.evaluate(async () => {
        const box = document.querySelector(".build-story");
        const canvas = box.querySelector("canvas");
        const next = () =>
          new Promise((resolve) => requestAnimationFrame(resolve));
        const results = [];
        for (const i of [
          1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 5,
        ]) {
          scrollTo(
            0,
            ((box.offsetHeight - innerHeight) * 0.97 * (i - 0.01)) / 16,
          );
          for (let j = 0; j < 12 && +box.dataset.stage !== i; j++) await next();
          await next();
          results.push([
            +box.dataset.stage,
            box.firstElementChild.getBoundingClientRect().top,
            canvas.toDataURL("image/jpeg", 0.15).length,
          ]);
        }
        return results;
      });
      assert.deepEqual(
        stages.map((a) => a[0]),
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 5],
      );
      assert(stages.every((a) => Math.abs(a[1]) < 2));
      assert(new Set(stages.map((a) => a[2])).size >= 15);
      if (i === 3 && !mobile) await page.screenshot({ path: "preview.png" });
      await page.click(".build-pin>div:first-child button");
      await page.waitForSelector('[data-stage="16"]');
      assert.equal(
        await page
          .locator(".build-art img")
          .evaluate((el) => getComputedStyle(el).opacity),
        "1",
      );
      assert(
        (await page.locator(".build-caption a").getAttribute("href")).includes(
          project.slug,
        ),
      );
      await page.click(".build-caption button");
      await page.waitForSelector('[data-stage="1"]');
      if (i === 0 || i === 1 || i === 4) {
        await page.locator(".build-nav button").nth(8).click();
        await page.waitForSelector('[data-stage="9"]');
      }
      assert(
        await page.evaluate(
          (slug) =>
            performance
              .getEntriesByType("resource")
              .filter((e) => e.name.includes("/animation/"))
              .every((e) => e.name.includes(slug)),
          project.slug,
        ),
      );
      console.log(project.slug, mobile ? "mobile" : "desktop");
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}

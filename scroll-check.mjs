import { preview } from "vite";
import { chromium } from "playwright";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4191, strictPort: true },
});
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: width < 500,
      hasTouch: width < 500,
    });
    await page.goto("http://127.0.0.1:4191");
    await page.waitForTimeout(1500);
    for (const light of [false, true]) {
      if (light) await page.click("[aria-label=Theme]");
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(750);
      const stats = await page.evaluate(async () => {
        const ambient = document.querySelector(".ambient");
        const read = () =>
          [...ambient.children].map((el) => getComputedStyle(el).opacity);
        const start = read(),
          limit = (document.documentElement.scrollHeight - innerHeight) * 0.33;
        const stamps = [];
        await new Promise((resolve) => {
          function step(t) {
            stamps.push(t);
            const elapsed = t - stamps[0];
            scrollTo(0, limit * Math.min(1, elapsed / 3000));
            if (elapsed < 3000) requestAnimationFrame(step);
            else resolve();
          }
          requestAnimationFrame(step);
        });
        const intervals = stamps
          .slice(1)
          .map((v, i) => v - stamps[i])
          .sort((a, b) => a - b);
        return {
          start,
          end: read(),
          fps: Math.round(
            (intervals.length * 1000) / (stamps.at(-1) - stamps[0]),
          ),
          p95: intervals[Math.floor(intervals.length * 0.95)],
        };
      });
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        throw Error("Horizontal overflow");
      console.log({ width, light, ...stats });
      if (stats.start.join() == stats.end.join())
        throw Error("Static background");
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}

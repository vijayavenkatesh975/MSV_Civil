import assert from "node:assert/strict";
import projects from "./src/projects.json" with { type: "json" };
import { preview } from "vite";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4173, strictPort: true },
});
import { chromium } from "playwright";
const b = await chromium.launch({ channel: "msedge" });
try {
  const p = await b.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 0.5,
    hasTouch: true,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.addInitScript(() => {
    window.open = (url) => (window.previewUrl = url);
  });
  p.setDefaultTimeout(7500);
  await p.goto("http://127.0.0.1:4173");
  await p.waitForTimeout(1800);
  await p.mouse.move(320, 460);
  await p.screenshot({ path: "preview.png" });
  assert(
    !(
      await p.locator("html").evaluate((el) => getComputedStyle(el).cursor)
    ).includes("url"),
  );
  const gradient = () =>
    p
      .locator("header")
      .evaluate((el) => getComputedStyle(el, "::after").backgroundImage);
  const start = await gradient();
  const session = await p.context().newCDPSession(p);
  for (const [type, x] of [
    ["touchStart", 800],
    ["touchMove", 520],
    ["touchEnd", 0],
  ])
    await session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: x ? [{ x, y: 320 }] : [],
    });
  await p.waitForTimeout(200);
  assert((await p.locator(".rail strong").innerText()).includes("05"));
  await p.click("[aria-label=Next]");
  await p.click(".intro a");
  await p.waitForTimeout(1500);
  assert.notEqual(await gradient(), start);
  const box = await p.locator("#projects .swiper").boundingBox();
  await p.mouse.move(box.x + 650, box.y + 150);
  await p.mouse.down();
  await p.mouse.move(box.x + 90, box.y + 150, { steps: 16 });
  await p.mouse.up();
  await p.waitForTimeout(650);
  assert(
    (await p
      .locator("#projects .swiper")
      .evaluate((el) => el.swiper.activeIndex)) > 0,
  );
  await p.goto("http://127.0.0.1:4173/");

  await p.click("[aria-label=Theme]");
  await p.reload();
  console.log(await p.locator("html").getAttribute("data-theme"));
  for (const width of [1440, 820, 390]) {
    await p.setViewportSize({ width, height: 844 });
    assert.equal(await p.evaluate(() => document.body.scrollWidth), width);
    if (width === 390) {
      await p.waitForTimeout(1300);
      await p.screenshot({ path: "mobile.png" });
    }
  }
  await p.click(".rail a:last-child");
  await p.click(".study button");
  await p.keyboard.press("ArrowRight");
  await p.keyboard.press("Escape");
  const first = p.url();
  await p.locator(".switcher a").last().click();
  await p.waitForURL((url) => url.href !== first);
  await p.waitForTimeout(700);
  await p.locator(".switcher a").first().click();
  await p.waitForURL(first);
  await p.click("header .brand");
  await p.click("text=தமிழ்");
  console.log(
    await p.locator("h1").innerText(),
    await p.evaluate(() => document.body.scrollWidth),
  );
  await p.reload();
  assert.equal(await p.locator("html").getAttribute("lang"), "ta");
  assert.equal(await p.locator("#contact").count(), 0);
  const actions = new Set();
  for (let i = 0; i < 7; i++) {
    await p.locator("#process .row").nth(i).click();
    actions.add(
      await p.locator(".blueprint path").last().getAttribute("class"),
    );
  }
  assert.equal(actions.size, 7);
  await p.locator(".stage-panel").press("ArrowRight");
  assert.equal(
    await p.locator("#process .row").first().getAttribute("aria-pressed"),
    "true",
  );
  await p.click(".stage-tools button:last-child");
  assert.equal(
    await p.locator("#process .row").nth(1).getAttribute("aria-pressed"),
    "true",
  );
  await p
    .locator(".elevation")
    .evaluate((el) => el.scrollIntoView({ block: "center" }));
  await p.waitForTimeout(700);
  assert.equal(
    await p
      .locator(".elevation path")
      .last()
      .evaluate((el) => parseFloat(getComputedStyle(el).strokeDashoffset)),
    0,
  );

  assert.equal(await p.evaluate(() => document.body.scrollWidth), 390);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.getByText("EN", { exact: true }).click();
  await p.goto("http://127.0.0.1:4173/");
  await p.locator("#gallery button").first().click();
  await p.keyboard.press("ArrowRight");
  await p.waitForTimeout(200);
  assert.equal(
    await p.locator("dialog .swiper").evaluate((el) => el.swiper.activeIndex),
    1,
  );
  await p.keyboard.press("Escape");
  for (const [i, a] of projects.entries()) {
    const url = "http://127.0.0.1:4173/projects/" + a.slug;
    await p.goto(url);
    await p.waitForSelector(".detail");
    assert.equal(await p.locator(".detail p:visible").count(), 0);
    assert.equal(await p.locator(".spec").count(), 1);
    assert((await p.locator(".feature-card").count()) >= 3);
    assert.equal(
      await p.locator('.build-caption a[href*="wa.me/919380614590"]').count(),
      1,
    );
    assert.equal(await p.locator(".study dd").count(), 3);
    await p.click(".study button");
    await p.waitForSelector("dialog[open]");
    await p.keyboard.press("Escape");
    await p.click(".journey summary");
    assert.equal(await p.locator(".journey li:visible").count(), 7);
    assert.equal(await p.locator(".switcher a").count(), 2);
    await p.click(".detail a.pill");
    await p.waitForSelector("#contact");
    const chat = new URL(
      await p.locator("#contact .channels a").last().getAttribute("href"),
    );
    assert.equal(chat.pathname, "/919380614590");
    assert(chat.searchParams.get("text").includes(url));
    assert.equal(
      await p.locator("#contact .channels a").first().getAttribute("href"),
      "tel:+919380614590",
    );
    await p.evaluate(
      async (urls) =>
        Promise.all(
          urls.map(async (src) => {
            const img = new Image();
            img.src = src;
            await img.decode();
          }),
        ),
      [...a.images, a.small],
    );
  }
  await p.locator("input").nth(0).fill("K & P");
  await p.locator("input").nth(1).fill("Chennai");
  await p.locator("input").nth(2).fill("40");
  await p.locator("input").nth(3).fill("30");
  await p.waitForSelector(".integrated-plot .plot");
  await p.locator("textarea").fill("Garden space preferred");
  await p.click('form button[type="submit"]');
  const fullUrl = new URL(await p.evaluate(() => window.previewUrl));
  assert(fullUrl.searchParams.get("text").includes("K & P"));
  assert(fullUrl.searchParams.get("text").includes("Srinivasan"));
  await p.click(".planning-link");
  await p.waitForSelector(".planning-form");
  assert.equal(await p.locator("input:required").count(), 2);
  await p.locator("input").nth(0).fill("A & B");
  await p.locator("input").nth(1).fill("Madurai");
  await p.click('form button[type="submit"]');
  const planned = async () =>
    new URL(await p.evaluate(() => window.previewUrl));
  assert.equal((await planned()).pathname, "/919380614590");
  assert((await planned()).searchParams.get("text").includes("Madurai"));
  await p.locator(".planning-form select").nth(0).selectOption("1,200 sq. ft. — Half ground");
  await p.locator(".planning-form select").nth(1).selectOption("East");
  await p.locator(".planning-form select").nth(3).selectOption("Duplex house");
  await p.locator(".planning-form select").nth(4).selectOption("Ground + 1 floor (G+1)");
  await p.locator(".planning-form select").nth(5).selectOption("3 BHK");
  await p.locator(".planning-form select").nth(10).selectOption("Vastu-based planning preferred");
  await p.locator(".room-chips button").first().click();
  await p.locator("textarea").fill("Study & balcony");
  await p.click('form button[type="submit"]');
  for (const value of ["A & B", "Madurai", "East", "3 BHK", "Study & balcony"])
    assert((await planned()).searchParams.get("text").includes(value));
  await p.click("text=தமிழ்");
  await p.click('form button[type="submit"]');
  assert((await planned()).searchParams.get("text").includes("வாஸ்து"));
  assert.equal(await p.evaluate(() => document.body.scrollWidth), 390);
  await p.goto("http://127.0.0.1:4173/");
  assert((await p.locator("#about").innerText()).includes("Srinivasan"));
  await p.click(".remote-plan a");
  await p.waitForSelector(".planning-form");
  await p.goto("http://127.0.0.1:4173/missing");
  await p.waitForSelector("text=404");
  assert.deepEqual(errors, []);
  console.log("Passed", projects.length);
} finally {
  await b.close();
  server.httpServer.close();
}

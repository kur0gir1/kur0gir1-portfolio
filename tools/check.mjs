import { chromium } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
const base = process.env.TEST_URL || "http://127.0.0.1:4322";
await mkdir(".tmp", { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
try {
  const p = await browser.newPage({
    reducedMotion: "reduce",
    permissions: ["clipboard-write", "clipboard-read"],
  });
  p.setDefaultTimeout(6500);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await p.goto(base);
  assert.equal(await p.locator(".feature").count(), 8);
  assert.equal(await p.locator(".archive").count(), 3);
  assert.equal(await p.locator("canvas").count(), 0);
  // Verify dithered headings and resting thumbnail overlays before hover/focus.
  for (const sel of ["#work h2", ".talk"]) {
    assert.match(
      await p.locator(sel).evaluate((el) => getComputedStyle(el).backgroundImage),
      /ink\.png/,
    );
  }
  assert.equal(await p.locator(".feature .cover .dither").count(), 8);
  assert.ok(
    await p
      .locator("#assetory .cover .dither")
      .evaluate((img) => img.naturalWidth > 0 && getComputedStyle(img).opacity === "1"),
  );
  await p.locator("#assetory .feature").focus();
  assert.equal(
    await p
      .locator("#assetory .cover .dither")
      .evaluate((img) => getComputedStyle(img).opacity),
    "0",
  );
  await p.evaluate(() => document.activeElement?.blur());
  for (const width of [1440, 768, 390, 320]) {
    await p.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
    await p.evaluate(() => document.fonts.ready);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    if (width !== 320)
      await p.screenshot({ path: ".tmp/home" + width + ".jpg" });
  }
  await p.locator("summary").first().focus();
  await p.keyboard.press("Enter");
  await p.locator("details[open] a").first().waitFor();
  await p.locator("#copy").click();
  assert.equal(
    await p.evaluate(() => navigator.clipboard.readText()),
    "kur0gir1.dev@gmail.com",
  );
  const links = await p
    .locator(".feature")
    .evaluateAll((nodes) => nodes.map((n) => n.href));
  for (const link of links) {
    await p.goto(link);
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.locator(".story").count(), 3);
    assert.equal(await p.locator("figure .dither").count(), 0);
    assert.match(
      await p.locator(".case h1").evaluate((el) => getComputedStyle(el).backgroundImage),
      /ink\.png/,
    );
    assert.ok(
      await p.locator("figure img").evaluate((img) => img.naturalWidth > 0),
    );
    const size = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(link, size);
    assert.equal(size, 320);
  }
  await p.goto(base);
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.locator(".emblem.ready").waitFor();
  await p.waitForTimeout(1200);
  await p.screenshot({ path: ".tmp/hero.jpg" });
  await sharp(".tmp/hero.jpg")
    .extract({ left: 60, top: 94, width: 1320, height: 693 })
    .resize(1200, 630)
    .jpeg({ quality: 90 })
    .toFile(".tmp/social.jpg");
  await p.mouse.move(160, 290);
  assert.ok(await p.locator("#ring").isVisible());
  async function checkPointer(x, y) {
    await p.mouse.move(x, y);
    const offsets = await p.evaluate(
      ([x, y]) =>
        ["#pointer", "#ring"].map((id) => {
          const rect = document.querySelector(id).getBoundingClientRect();
          return Math.hypot(
            rect.x + rect.width / 2 - x,
            rect.y + rect.height / 2 - y,
          );
        }),
      [x, y],
    );
    assert.ok(
      offsets.every((d) => d < 0.1),
      "Cursor drift: " + offsets.join(", "),
    );
  }
  await checkPointer(1200, 710);
  await checkPointer(35, 110);
  await checkPointer(670, 488);
  await p.locator(".scroll").click();
  await p.waitForTimeout(1200);
  assert.ok((await p.locator("#work").boundingBox()).height < 1300);
  const pos = await p.evaluate(() => scrollY);
  const rowBox = await p.locator("#assetory .feature").boundingBox();
  await checkPointer(450, Math.round(rowBox.y + rowBox.height / 2));
  await p.waitForTimeout(100);
  await checkPointer(700, Math.round(rowBox.y + rowBox.height / 2));
  await p.locator("#assetory .feature").click();
  await p.locator(".case").waitFor();
  await p.waitForTimeout(900);
  await p.goBack();
  await p.locator("#assetory").waitFor();
  await p.waitForTimeout(1100);
  console.log(
    "Return",
    pos,
    await p.evaluate(() => [scrollY, document.activeElement?.className]),
  );
  assert.ok(Math.abs(pos - (await p.evaluate(() => scrollY))) < 10);
  assert.equal(
    await p.evaluate(() => document.activeElement?.className),
    "feature",
  );
  // Exercise the reading mask in both directions, independent of the line wraps.
  async function readAt(fraction) {
    await p.locator(".statement").evaluate((el, f) => {
      const start =
        el.getBoundingClientRect().top + scrollY - innerHeight * 0.85;
      scrollTo(0, start + (el.offsetHeight + innerHeight * 0.43) * f);
    }, fraction);
    await p.waitForTimeout(550);
    const value = await p
      .locator(".statement")
      .evaluate((el) => parseFloat(el.style.getPropertyValue("--read")));
    assert.ok(Math.abs(value - 100 * fraction) < 5);
  }
  await readAt(0.5);
  await readAt(0.93);
  await readAt(0.25);
  const heading = p.locator("summary").first();
  await heading.scrollIntoViewIfNeeded();
  const panel = p.locator("details").first();
  const height = async () => (await panel.boundingBox()).height;
  const closed = await height();
  await heading.click();
  await p.waitForTimeout(80);
  const middle = await height();
  await p.waitForTimeout(440);
  assert.ok(closed < middle && middle < (await height()));
  await heading.click();
  await p.waitForTimeout(480);
  assert.equal(await height(), closed);
  await p.goto(base + "/work/cryptolance/");
  await p.reload();
  assert.match(
    await p.locator(".dest a").getAttribute("href"),
    /node-id=193-11529/,
  );
  await p.locator(".back").click();
  await p.locator("#cryptolance").waitFor();
  await p.waitForTimeout(1100);
  assert.ok(Math.abs((await p.locator("#cryptolance").boundingBox()).y) < 150);
  const low = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  await low.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (k, ...args) {
      return k.startsWith("webgl") ? null : get.call(this, k, ...args);
    };
  });
  await low.goto(base);
  await low.waitForTimeout(750);
  assert.ok(
    await low
      .locator(".emblem img")
      .evaluate(
        (i) => i.naturalWidth > 0 && getComputedStyle(i).opacity === "1",
      ),
  );
  await low.locator("#bingo a").tap();
  await low.locator(".case").waitFor();
  assert.equal(await low.locator(".dest a").count(), 6);
  assert.deepEqual(errors, []);
  console.log("Checks passed");
} finally {
  await browser.close();
}

import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const baseUrl = process.env.QA_URL ?? "http://127.0.0.1:4321/";
const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", ".qa-screenshots");

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 834, height: 1194 },
  { name: "mobile", width: 390, height: 844 }
];

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();

for (const vp of viewports) {
  await page.setViewportSize({ width: vp.width, height: vp.height });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);

  if (await page.locator(".page-portfolio").count()) {
    assert.match(await page.locator(".hero__lead").textContent(), /\u00ad/);
    const protectedText = await page.locator("main a, main code, main pre").allTextContents();
    assert.doesNotMatch(protectedText.join(""), /\u00ad/);
    for (const project of await page.locator(".project-card").all()) {
      const preview = project.locator("img");
      await preview.scrollIntoViewIfNeeded();
      await preview.evaluate((image) => image.decode());
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  }

  await page.screenshot({
    path: join(outDir, `${vp.name}-full.png`),
    fullPage: true
  });

  await page.screenshot({
    path: join(outDir, `${vp.name}-hero.png`),
    fullPage: false
  });
}

const motion = page.getByRole("switch", { name: "Animaatiot" });
await page.emulateMedia({ reducedMotion: "no-preference" });
await motion.check();
await motion.press("Space");
await page.reload();
await motion.waitFor();
assert.equal(await motion.isChecked(), false);
assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a instanceof CSSAnimation).length), 0);

await browser.close();
console.log("Screenshots saved to .qa-screenshots/");

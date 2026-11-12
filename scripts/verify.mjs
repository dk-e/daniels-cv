import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { cv } from "../src/content/cv.ts";

await mkdir(".tmp", { recursive: true });
const baseUrl = process.env.CV_TEST_URL || "http://127.0.0.1:3000";

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CV_BROWSER_EXECUTABLE,
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  permissions: ["clipboard-read", "clipboard-write"],
  reducedMotion: "reduce",
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
assert.equal(response.status(), 200);
assert.ok((await page.title()).includes(cv.name));
await page.getByRole("heading", { level: 1 }).waitFor();
await page.evaluate(() => document.fonts.ready);
assert.equal(
  await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth,
  ),
  true,
);
for (const id of [
  "about",
  "projects",
  "education",
  "experience",
  "skills",
  "achievements",
  "contact",
])
  assert.equal(await page.locator("#" + id).count(), 1);
const download = await page.request.get(new URL(cv.cvFile, baseUrl).href);
assert.equal(download.status(), 200);
assert.equal((await download.body()).subarray(0, 5).toString(), "%PDF-");
assert.equal(
  (await page.request.get(new URL("/og-image.png", baseUrl).href)).status(),
  200,
);
assert.equal(
  (await page.request.get(new URL("/sitemap.xml", baseUrl).href)).status(),
  200,
);
assert.equal(await page.locator(`a[href="mailto:${cv.email}"]`).count(), 2);
const detail = page.locator("details").first();
await detail.locator("summary").click();
assert.equal(await detail.getAttribute("open"), "");
await detail.locator("summary").click();
await page.getByRole("button", { name: "Copy email", exact: true }).click();
await page.getByRole("button", { name: "Copied", exact: true }).waitFor();
assert.equal(
  await page.evaluate(() => navigator.clipboard.readText()),
  cv.email,
);
const desktopAxe = await new AxeBuilder({ page })
  .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
  .analyze();
assert.deepEqual(
  desktopAxe.violations.map((x) => ({
    id: x.id,
    targets: x.nodes.map((n) => n.target),
  })),
  [],
);
await page.evaluate(() => window.scrollTo(0, 0));
await page.screenshot({ path: ".tmp/desktop-hero.png" });
await page.screenshot({ path: ".tmp/desktop-full.png", fullPage: true });
for (const width of [320, 375, 768, 1024]) {
  await page.setViewportSize({ width, height: 900 });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
    true,
    "Overflow at " + width,
  );
}
await page.setViewportSize({ width: 375, height: 812 });
await page.getByRole("button", { name: "Open navigation" }).click();
await page
  .getByRole("navigation", { name: "Mobile navigation" })
  .getByRole("link", { name: "Projects" })
  .click();
assert.equal(
  await page.getByRole("navigation", { name: "Mobile navigation" }).count(),
  0,
);
assert.equal(new URL(page.url()).hash, "#projects");
await page.getByRole("button", { name: "Open navigation" }).click();
await page
  .getByRole("navigation", { name: "Mobile navigation" })
  .getByRole("link", { name: "About" })
  .focus();
await page.keyboard.press("Escape");
assert.equal(
  await page.getByRole("navigation", { name: "Mobile navigation" }).count(),
  0,
);
await page.evaluate(() => window.scrollTo(0, 0));
const mobileAxe = await new AxeBuilder({ page })
  .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
  .analyze();
assert.deepEqual(
  mobileAxe.violations.map((x) => ({
    id: x.id,
    targets: x.nodes.map((n) => n.target),
  })),
  [],
);
await page.screenshot({ path: ".tmp/mobile-hero.png" });
await page.screenshot({ path: ".tmp/mobile-full.png", fullPage: true });
await page.evaluate(() => {
  navigator.clipboard.writeText = async () => {
    throw new Error("denied");
  };
});
await page.getByRole("button", { name: "Copy email", exact: true }).waitFor();
await page.getByRole("button", { name: "Copy email", exact: true }).click();
await page.getByRole("status").filter({ hasText: "Couldn’t copy." }).waitFor();
assert.deepEqual(errors, []);
console.log(
  "PASS: production page, all section anchors, original PDF, sharing image, sitemap, project details, clipboard success/failure, mobile navigation, Escape, 5 responsive widths, desktop/mobile WCAG 2.1 AA checks, no browser errors.",
);
await browser.close();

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
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1100 },
    reducedMotion: "reduce",
    colorScheme: "light",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  async function assertLightPalette() {
    await page.waitForFunction(
      () => getComputedStyle(document.documentElement).colorScheme === "light",
    );
    const brightness = await page.locator("#cv").evaluate((element) => {
      const channels = getComputedStyle(element)
        .backgroundColor.match(/\d+/g)
        .slice(0, 3)
        .map(Number);
      return channels.reduce((sum, value) => sum + value, 0) / 3;
    });
    assert.ok(brightness > 220, "Paper should use the light palette");
  }
  async function printCV(filename) {
    await page.emulateMedia({ media: "print" });
    assert.equal(
      await page
        .locator("#cv")
        .evaluate((element) => getComputedStyle(element).backgroundColor),
      "rgb(255, 255, 255)",
    );
    const printed = await page.pdf({
      path: filename,
      preferCSSPageSize: true,
      printBackground: true,
    });
    const pages = (printed.toString("latin1").match(/\/Type\s*\/Page\b/g) || [])
      .length;
    assert.equal(pages, 1, "The current CV should print on one A4 page");
    await page.emulateMedia({ media: "screen" });
  }
  const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  assert.equal(
    await page.getByRole("navigation").getByRole("radio").count(),
    0,
    "The toolbar should have no theme options",
  );
  await assertLightPalette();
  assert.ok((await page.title()).includes(cv.name));
  assert.equal(
    await page
      .getByRole("heading", { level: 1, name: cv.name, exact: true })
      .count(),
    1,
  );
  assert.deepEqual(
    await page.getByRole("heading", { level: 2 }).allTextContents(),
    [
      "Profile",
      "Education",
      "Technical projects",
      "Technical skills",
      "Achievements",
      "Work experience",
    ],
  );
  assert.equal(await page.locator("#profile p").textContent(), cv.profile);
  for (const project of cv.projects)
    for (const bullet of project.bullets)
      assert.equal(await page.getByText(bullet, { exact: true }).count(), 1);
  for (const [section, items] of [
    ["education", cv.education],
    ["experience", cv.experience],
  ]) {
    for (const item of items) {
      if (!("logo" in item) || !item.logo) continue;
      const logo = page.locator(`#${section} img[src="${item.logo}"]`);
      await logo.scrollIntoViewIfNeeded();
      await logo.evaluate((element) => element.decode());
      assert.equal(await logo.isVisible(), true);
    }
  }
  assert.equal(await page.locator(`a[href="mailto:${cv.email}"]`).count(), 1);
  if (cv.phone)
    assert.equal(
      await page
        .locator(`a[href="tel:${cv.phone.replace(/\s/g, "")}"]`)
        .count(),
      1,
    );
  const pdf = await page.request.get(new URL(cv.cvFile, baseUrl).href);
  assert.equal(pdf.status(), 200);
  assert.equal((await pdf.body()).subarray(0, 5).toString(), "%PDF-");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("link", { name: "Download PDF", exact: true }).click(),
  ]);
  assert.equal(download.suggestedFilename(), cv.cvFile.split("/").at(-1));
  assert.equal(
    (await page.request.get(new URL("/og-image.png", baseUrl).href)).status(),
    200,
  );
  assert.equal(
    (await page.request.get(new URL("/sitemap.xml", baseUrl).href)).status(),
    200,
  );
  await page.evaluate(() => {
    window.__printCalls = 0;
    window.print = () => {
      window.__printCalls += 1;
    };
  });
  await page.getByRole("button", { name: "Print CV", exact: true }).click();
  assert.equal(await page.evaluate(() => window.__printCalls), 1);
  await page.getByRole("heading", { level: 1 }).click();
  await page.evaluate(() => document.fonts.ready);
  const readingWidth = await page
    .locator("#profile > p")
    .evaluate((element) => element.getBoundingClientRect().width);
  assert.ok(
    readingWidth > 400 && readingWidth < 900,
    "Desktop CV column should have a readable width",
  );
  const a11y = async () => {
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    assert.deepEqual(
      result.violations.map((item) => ({
        id: item.id,
        targets: item.nodes.map((node) => node.target),
      })),
      [],
    );
  };
  await a11y();
  await page.screenshot({ path: ".tmp/desktop-full.png", fullPage: true });
  await page.screenshot({ path: ".tmp/desktop-hero.png" });
  await printCV(".tmp/printed-cv.pdf");
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
      `Horizontal overflow at ${width}px`,
    );
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await a11y();
  await page.screenshot({ path: ".tmp/mobile-full.png", fullPage: true });
  await page.screenshot({ path: ".tmp/mobile-hero.png" });
  await page.emulateMedia({ colorScheme: "dark" });
  await assertLightPalette();
  await page.evaluate(() => localStorage.setItem("daniels-cv-theme", "dark"));
  await page.reload({ waitUntil: "networkidle" });
  await assertLightPalette();
  assert.deepEqual(errors, []);
  console.log(
    "PASS: CV content and section order, original PDF download, print action, one-page A4 print output, sharing image, sitemap, education and employer logos, five responsive widths, desktop/mobile WCAG checks, and light appearance with a dark system or saved preference, no browser errors.",
  );
} finally {
  await browser.close();
}

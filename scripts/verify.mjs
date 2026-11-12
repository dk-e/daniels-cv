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
  async function assertTheme(target, appearance) {
    await target.waitForFunction(
      (value) =>
        getComputedStyle(document.documentElement).colorScheme === value,
      appearance,
    );
    const brightness = await target.locator("#cv").evaluate((element) => {
      const channels = getComputedStyle(element)
        .backgroundColor.match(/\d+/g)
        .slice(0, 3)
        .map(Number);
      return channels.reduce((sum, value) => sum + value, 0) / 3;
    });
    assert.ok(
      appearance === "dark" ? brightness < 80 : brightness > 220,
      `Paper should use the ${appearance} palette`,
    );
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
  await page
    .getByRole("radio", { name: "System theme", exact: true })
    .waitFor();
  assert.equal(
    await page
      .getByRole("radio", { name: "System theme", exact: true })
      .isChecked(),
    true,
  );
  await assertTheme(page, "light");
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
      "Work experience",
      "Achievements",
    ],
  );
  assert.equal(await page.locator("#profile p").textContent(), cv.profile);
  for (const project of cv.projects)
    for (const bullet of project.bullets)
      assert.equal(await page.getByText(bullet, { exact: true }).count(), 1);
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
  // System changes apply immediately while no manual override is selected.
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.emulateMedia({ colorScheme: "dark" });
  await assertTheme(page, "dark");
  assert.equal(
    await page
      .getByRole("radio", { name: "System theme", exact: true })
      .isChecked(),
    true,
  );
  await a11y();
  await page.screenshot({ path: ".tmp/desktop-dark.png", fullPage: true });
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
      `Dark-mode overflow at ${width}px`,
    );
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await a11y();
  await page.screenshot({ path: ".tmp/mobile-dark.png", fullPage: true });

  // Explicit choices override the OS and survive reload; native radios support arrows.
  await page.getByRole("radio", { name: "Light theme", exact: true }).check();
  await assertTheme(page, "light");
  await page.reload({ waitUntil: "networkidle" });
  await assertTheme(page, "light");
  assert.equal(
    await page
      .getByRole("radio", { name: "Light theme", exact: true })
      .isChecked(),
    true,
  );
  await page.getByRole("radio", { name: "Light theme", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await assertTheme(page, "dark");
  assert.equal(
    await page
      .getByRole("radio", { name: "Dark theme", exact: true })
      .isChecked(),
    true,
  );
  await page.reload({ waitUntil: "networkidle" });
  await assertTheme(page, "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await assertTheme(page, "dark");

  // Preferences stay in sync between tabs.
  const other = await context.newPage();
  await other.goto(baseUrl, { waitUntil: "networkidle" });
  await assertTheme(other, "dark");
  await other.getByRole("radio", { name: "Light theme", exact: true }).check();
  await assertTheme(page, "light");
  await other.close();
  await page.getByRole("radio", { name: "System theme", exact: true }).check();
  await assertTheme(page, "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await assertTheme(page, "dark");
  await page.reload({ waitUntil: "networkidle" });
  await assertTheme(page, "dark");
  assert.equal(
    await page
      .getByRole("radio", { name: "System theme", exact: true })
      .isChecked(),
    true,
  );
  await page.setViewportSize({ width: 1440, height: 1100 });
  await printCV(".tmp/printed-cv-from-dark.pdf");
  await assertTheme(page, "dark");

  // The initial inline theme script works before React's external bundles load.
  const earlyContext = await browser.newContext({ colorScheme: "dark" });
  await earlyContext.route(/\/_next\/.*\.js(?:\?.*)?$/, (route) =>
    route.abort(),
  );
  const early = await earlyContext.newPage();
  await early.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await assertTheme(early, "dark");
  await early.evaluate(() => localStorage.setItem("daniels-cv-theme", "light"));
  await early.reload({ waitUntil: "domcontentloaded" });
  await assertTheme(early, "light");
  await earlyContext.close();
  assert.deepEqual(errors, []);
  console.log(
    "PASS: CV content and section order, original PDF download, print action, one-page A4 print output, sharing image, sitemap, five responsive widths in both themes, desktop/mobile WCAG checks, system theme changes, keyboard control, saved preferences, cross-tab sync, pre-hydration theme, light printing from dark mode, no browser errors.",
  );
} finally {
  await browser.close();
}

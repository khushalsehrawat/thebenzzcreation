import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3011";
const browser = await chromium.launch({ executablePath: process.env.TEST_BROWSER_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
try {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const accessibilityContext = await browser.newContext();
  const accessibilityPage = await accessibilityContext.newPage();
  await mkdir("artifacts/contact", { recursive: true });
  for (const path of ["/contact", "/services/brand-identity"]) {
    assert.equal((await page.goto(base + path)).status(), 200);
    await accessibilityPage.goto(base + path);
    assert.equal((await new AxeBuilder({ page: accessibilityPage }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()).violations.length, 0, path);
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path);
    }
    await page.screenshot({ path: `artifacts/contact/${path.split("/").at(-1)}.png`, fullPage: true });
  }
  await page.goto(base + "/contact");
  await page.locator('[name="name"]').fill("QA Native Form");
  await page.locator('[name="email"]').fill("qa@example.com");
  await page.locator('[name="service"]').selectOption("brand-identity");
  await page.locator(".contact-enquiry .more-details > summary").click();
  await page.locator('[name="country"]').fill("United Kingdom");
  await page.locator('[name="timezone"]').fill("Europe/London");
  await page.locator('[name="budget"]').fill("GBP 5,000");
  await page.locator('[name="message"]').fill("short");
  await page.locator('[name="consent"]').check();
  // Bypass browser constraints to exercise server validation with site scripts disabled.
  await page.locator("form").evaluate(form => { form.noValidate = true; });
  const response = page.waitForNavigation();
  await page.getByRole("button", { name: "Send enquiry" }).click();
  assert.equal((await response).status(), 400);
  assert.equal(await page.locator('[name="budget"]').inputValue(), "GBP 5,000");
  assert.equal(await page.locator('[name="country"]').inputValue(), "United Kingdom");
  assert.equal(await page.locator('[name="timezone"]').inputValue(), "Europe/London");
  assert.match(await page.locator("main").innerText(), /Please check/);
  await writeFile("artifacts/contact/report.json", JSON.stringify({ javaScript: false, nativePostStatus: 400, preserved: ["budget", "country", "timezone"], layoutAndAccessibility: "passed", realMailSent: false }, null, 2));
  console.log("PASS JavaScript-free contact POST, preserved international fields, brand page, responsive layout and accessibility; no real mail sent.");
  await context.close();
  await accessibilityPage.close();
} finally { await browser.close(); }

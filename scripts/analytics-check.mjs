import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3011";
const browser = await chromium.launch({
  executablePath: process.env.TEST_BROWSER_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const context = await browser.newContext();
let delivery = "success";
let submissions = 0;
// Never send real enquiries or analytics, even when checking a live deployment.
await context.route("**/*", async (route) => {
  const url = new URL(route.request().url());
  if (url.origin === new URL(base).origin && url.pathname === "/api/enquiry") {
    submissions++;
    return route.fulfill({ status: 200, json: {
      validated: true, delivery: { provider: "web3forms", accessKey: "test-only" },
    } });
  }
  if (url.hostname === "api.web3forms.com") {
    return route.fulfill({ status: delivery === "success" ? 200 : 500,
      json: { success: delivery === "success" } });
  }
  if (url.origin !== new URL(base).origin) {
    return route.fulfill({ status: 200, contentType: "application/javascript", body: "/* intercepted QA traffic */" });
  }
  return route.continue();
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", error => errors.push(error.message));
const clarityRequests = [];
page.on("request", request => {
  if (new URL(request.url()).hostname.endsWith("clarity.ms")) clarityRequests.push(request.url());
});
const events = () => page.evaluate(() => (window.dataLayer || [])
  .filter(item => item[0] === "event").map(item => Array.from(item)));
async function contactClicks() {
  await page.evaluate(() => {
    for (const selector of ['a[href^="tel:"]', 'a[href^="https://wa.me/"]']) {
      const link = document.querySelector(selector);
      if (!link) throw new Error("Missing contact link: " + selector);
      link.addEventListener("click", event => event.preventDefault(), { once: true });
      link.click();
    }
  });
}
async function submit(service) {
  await page.locator('#f [name="name"]').fill("Analytics QA");
  await page.locator('#f [name="email"]').fill("analytics-qa@example.com");
  await page.locator("#ssel").selectOption(service);
  await page.locator('#f [name="msg"]').fill("Mocked analytics verification; no real enquiry is delivered.");
  await page.locator('#f [name="consent"]').check();
  await page.locator('#f [type="submit"]').click();
  await page.waitForFunction(state => document.querySelector("#st").dataset.state === state,
    delivery === "success" ? "success" : "error");
}
try {
  await page.goto(base, { waitUntil: "networkidle" });
  assert.deepEqual(clarityRequests, [], "Clarity must not load directly before consent");
  assert.ok(await page.locator('[data-choice="granted"]').isVisible());
  assert.equal(await page.locator("script[data-gtm-container]").count(), 0);
  const googleTag = new URL(await page.locator("script[data-google-tag]").getAttribute("src"));
  assert.equal(googleTag.pathname, "/gtag/js");
  assert.match(googleTag.searchParams.get("id"), /^G-[A-Z0-9]{4,20}$/);
  assert.equal(await page.locator('script[src*="gtm.js?id=G-"]').count(), 0);
  await contactClicks();
  await submit("Web development");
  assert.deepEqual(await events(), [], "No contact or lead events before analytics consent");

  await page.locator('[data-choice="granted"]').click();
  assert.equal(await page.locator('script[data-gtm-container="GTM-PGV57RK3"]').count(), 1);
  const container = new URL(await page.locator("script[data-gtm-container]").getAttribute("src"));
  assert.equal(container.pathname, "/gtm.js");
  assert.equal(container.searchParams.get("id"), "GTM-PGV57RK3");
  assert.equal(await page.locator('script[src*="/gtag/js?"]').count(), 1);
  await contactClicks();
  assert.equal((await events()).filter(item => item[1] === "call_click").length, 1);
  assert.equal((await events()).filter(item => item[1] === "whatsapp_click").length, 1);

  // Invalid submissions and failed delivery must never become leads.
  await page.locator('#f [type="submit"]').click();
  assert.equal(submissions, 1);
  delivery = "error";
  await submit("Web development");
  assert.equal((await events()).filter(item => item[1] === "generate_lead").length, 0);
  delivery = "success";
  await submit("Web development");
  await submit("Design and brand");
  const leads = (await events()).filter(item => item[1] === "generate_lead");
  assert.deepEqual(leads.map(item => item[2].service), ["websites", "brand-identity"]);
  for (const [, , parameters] of leads) {
    assert.deepEqual(Object.keys(parameters).sort(), ["form_id", "lead_source", "service"]);
  }

  await page.locator("footer [data-analytics-settings]").click();
  await page.locator('[data-choice="denied"]').click();
  const before = await events();
  await contactClicks();
  await submit("Web development");
  assert.deepEqual(await events(), before, "Consent withdrawal suppresses contact and lead events");
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("script[data-gtm-container]").count(), 0);
  // Exercise the client fallback when the server-rendered Google loader is absent.
  await page.locator("script[data-google-tag]").evaluate(script => script.remove());
  await page.locator("footer [data-analytics-settings]").click();
  await page.locator('[data-choice="granted"]').click();
  const fallback = new URL(await page.locator('script[data-consent="analytics"]').getAttribute("src"));
  assert.equal(fallback.pathname, "/gtag/js");
  assert.match(fallback.searchParams.get("id"), /^G-[A-Z0-9]{4,20}$/);
  assert.equal(await page.locator('script[src*="/gtag/js?"]').count(), 1);
  assert.deepEqual(errors, []);
  console.log("PASS consent, withdrawal, call/WhatsApp clicks, validated enquiries, failed delivery, brand enquiries and lead data privacy; all external traffic mocked.");
} finally {
  await context.close();
  await browser.close();
}

import test, { mock } from "node:test";
import assert from "node:assert/strict";
import nodemailer from "nodemailer";
import { NextRequest } from "next/server";
import { POST } from "../app/contact/route";
import { renderHome, renderInformation, renderService } from "../lib/seo";
import { allServices } from "../lib/seo-content";
const input = { name: "QA Test", email: "qa@example.com", service: "brand-identity", countryCode: "+44", phone: "7700 900123", company: "Example Studio", budget: "GBP 5,000", country: "United Kingdom", timezone: "Europe/London", message: "Test-only project enquiry for the native form.", consent: "yes" };
const request = (fields: Record<string, string>) => new NextRequest("https://www.thebenzzcreations.com/contact", { method: "POST", headers: { origin: "https://www.thebenzzcreations.com", "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(fields) });

test("contact page requires business, national phone and country code on the server", async () => {
  const response = await POST(request({ ...input, company: " ", phone: "", countryCode: "" }));
  assert.equal(response.status, 400);
  const html = await response.text();
  for (const name of ["company", "phone", "countryCode"]) {
    assert.match(html, new RegExp(`name="${name}"[^>]*required`));
    assert.ok(html.includes(`id="contact-error-${name}"`));
  }
  const invalid = await POST(request({ ...input, phone: "not a number", countryCode: "44" }));
  assert.equal(invalid.status, 400);
  const errors = await invalid.text();
  assert.ok(errors.includes('id="contact-error-phone"'));
  assert.ok(errors.includes('id="contact-error-countryCode"'));
});

test("native form validates without JavaScript and preserves international inputs safely", async () => {
  const result = await POST(request({ ...input, message: "short", name: '<script>alert("x")</script>' }));
  assert.equal(result.status, 400);
  assert.match(result.headers.get("content-type")!, /text\/html; charset=utf-8/);
  const html = await result.text();
  assert.ok(html.includes("GBP 5,000") && html.includes("Europe/London") && html.includes("United Kingdom"));
  assert.ok(!html.includes('<script>alert("x")</script>'));
  assert.ok(html.includes('action="/contact" method="post"'));
});

test("native SMTP sends all fields once and only reports success after provider acceptance", async () => {
  const keys = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASSWORD", "SMTP_FROM"];
  const previous = keys.map(key => process.env[key]);
  let captured = "";
  try {
    for (const key of keys) process.env[key] = key === "SMTP_PORT" ? "587" : "qa-fixture";
    const transport = mock.method(nodemailer, "createTransport", () => ({ sendMail: async (mail: { text: string }) => { captured = mail.text; return { accepted: ["qa@example.com"] }; }, close() {} }));
    try {
      const result = await POST(request(input));
      assert.equal(result.status, 200);
      assert.match(await result.text(), /Enquiry accepted/);
      for (const value of ["GBP 5,000", "United Kingdom", "Europe/London", "+44 7700 900123", "Example Studio", input.message]) assert.ok(captured.includes(value), value);
      assert.equal(transport.mock.callCount(), 1);
    } finally { transport.mock.restore(); }
    delete process.env.SMTP_HOST;
    const unavailable = await POST(request(input));
    assert.equal(unavailable.status, 503);
    assert.match(await unavailable.text(), /has not been sent/);
  } finally { keys.forEach((key, index) => { if (previous[index] === undefined) delete process.env[key]; else process.env[key] = previous[index]; }); }
});

test("contact entry, branding sample and service FAQs are visible without scripts", async () => {
  const contact = await renderInformation("/contact");
  assert.match(contact, /<form action="\/contact" method="post">/);
  for (const field of ["country", "timezone", "budget"]) assert.ok(contact.includes(`name="${field}"`));
  const home = await renderHome();
  assert.match(home, /href="\/services\/brand-identity"/);
  const brand = (await renderService("brand-identity"))!;
  assert.match(brand, /Studio identity sample/);
  assert.match(brand, /src="\/brand-mark.png"/);
  for (const service of allServices) {
    assert.ok(service.faq.length >= 6 && service.faq.length <= 8, service.slug);
    if (service.slug !== "website-development") assert.ok(!service.faq.some(([question]) => /website maintenance/i.test(question)), service.slug);
  }
});

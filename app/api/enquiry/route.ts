import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactForm } from "@/lib/contact-form";
import type { EnquiryErrors } from "@/lib/enquiry";
import {
  BUSINESS_EMAIL,
  WEB3FORMS_PUBLIC_ACCESS_KEY,
  WEB3FORMS_SUBJECT,
  MAX_ENQUIRY_BYTES,
  createEnquiryRateLimiter,
  enquiryEmailText,
  isAllowedEnquiryOrigin,
  validateEnquiry,
} from "@/lib/enquiry";

export const runtime = "nodejs";
const rateLimit = createEnquiryRateLimiter();
const headers = { "Cache-Control": "no-store" };

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type")?.toLowerCase() || "";
  const native = contentType.startsWith("application/x-www-form-urlencoded");
  let input: unknown;
  const reply = (body: Record<string, unknown>, init?: ResponseInit) => {
    if (!native) return NextResponse.json(body, init);
    const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
    const message = String(body.message || body.error || "Please review your enquiry.");
    const form = body.success ? '<p><a href="/contact">Return to contact</a></p>' : contactForm((input || {}) as Record<string, unknown>, (body.errors || {}) as EnquiryErrors);
    return new Response(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,follow"><title>Project enquiry | TheBenzzCreations</title><link rel="stylesheet" href="/reference/fonts.css"><link rel="stylesheet" href="/reference/design.css"><link rel="stylesheet" href="/reference/seo.css"></head><body class="seo-page"><main class="wrap seo-content"><h1>${body.success ? "Enquiry accepted" : "Review your enquiry"}</h1><p role="status">${escape(message)}</p>${form}<p><a href="/contact">Contact options</a></p></main></body></html>`, { ...init, headers: { ...Object.fromEntries(new Headers(init?.headers)), "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });
  };
  if (
    !isAllowedEnquiryOrigin(
      request.headers.get("origin"),
      request.url,
      process.env.NEXT_PUBLIC_SITE_URL,
      request.headers.get("host"),
    )
  ) {
    return reply(
      { error: "Please send your enquiry from this website." },
      { status: 403, headers },
    );
  }
  if (!native && !contentType.startsWith("application/json")) return reply({ error: "Please use the project enquiry form." }, { status: 415, headers });

  // Trust forwarded IP headers only behind a platform that replaces incoming client values.
  const clientKey = (
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    "unidentified"
  )
    .trim()
    .slice(0, 128);
  const limit = rateLimit(clientKey);
  if (!limit.allowed) {
    return reply(
      {
        error:
          "Too many attempts. Please try again in a few minutes, or email us directly.",
      },
      {
        status: 429,
        headers: { ...headers, "Retry-After": String(limit.retryAfter) },
      },
    );
  }

  try {
    const announcedLength = Number(request.headers.get("content-length") || 0);
    if (announcedLength > MAX_ENQUIRY_BYTES)
      return reply(
        { error: "Your enquiry is too long. Please shorten it and try again." },
        { status: 413, headers },
      );
    const reader = request.body?.getReader();
    if (!reader)
      return reply(
        { error: "Please complete the enquiry form." },
        { status: 400, headers },
      );
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_ENQUIRY_BYTES) {
        await reader.cancel();
        return reply(
          {
            error: "Your enquiry is too long. Please shorten it and try again.",
          },
          { status: 413, headers },
        );
      }
      chunks.push(value);
    }
    const body = Buffer.concat(chunks).toString("utf8");
    if (native) {
      const fields = Object.fromEntries(new URLSearchParams(body));
      const aliases: Record<string, string> = { "Web development": "websites", "Mobile apps": "mobile-apps", "Software engineering": "custom-software", "AI and automation": "ai-automation", "E-commerce": "ecommerce", "Design and brand": "brand-identity", "Growth and support": "seo-support", "Not sure yet": "websites" };
      input = { ...fields, company: fields.company || fields.biz || "", service: aliases[fields.svc] || fields.service || fields.svc || "", message: fields.message || fields.msg || "", timeline: fields.timeline || fields.time || "", consent: ["yes", "on"].includes(fields.consent) };
    } else input = JSON.parse(body);
  } catch {
    return reply(
      { error: "We could not read your enquiry. Please try again." },
      { status: 400, headers },
    );
  }

  const result = validateEnquiry(input, { requireContactDetails: request.nextUrl.pathname === "/contact" });
  if (!result.valid)
    return reply(
      { error: "Please check the highlighted fields.", errors: result.errors },
      { status: 400, headers },
    );

  const provider = native ? "smtp" : process.env.ENQUIRY_PROVIDER || "web3forms";
  if (provider === "web3forms") {
    // Web3Forms requires direct browser submission on its standard plan.
    // Validation authorizes that next step; it does not mean delivery succeeded.
    const accessKey =
      process.env.WEB3FORMS_ACCESS_KEY || WEB3FORMS_PUBLIC_ACCESS_KEY;
    return reply(
      { validated: true, delivery: { provider: "web3forms", accessKey } },
      { headers },
    );
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM } =
    process.env;
  const port = Number(SMTP_PORT || 587);
  if (
    provider !== "smtp" ||
    !SMTP_HOST ||
    !SMTP_USER ||
    !SMTP_PASSWORD ||
    !SMTP_FROM ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    return reply(
      {
        error:
          "The enquiry form is temporarily unavailable. Your message has not been sent. Please email or WhatsApp us using the links below.",
      },
      { status: 503, headers },
    );
  }

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    const delivery = await transport.sendMail({
      from: SMTP_FROM,
      to: BUSINESS_EMAIL,
      replyTo: { name: result.data.name, address: result.data.email },
      subject: WEB3FORMS_SUBJECT,
      text: enquiryEmailText(result.data),
    });
    if (!delivery.accepted?.length) throw new Error("Recipient not accepted");
    return reply(
      {
        success: true,
        message:
          "Your enquiry has been sent. We’ll reply to the email address you provided.",
      },
      { headers },
    );
  } catch {
    // Never log contact details, message contents, credentials or provider responses.
    return reply(
      {
        error:
          "We could not confirm delivery. Please email or WhatsApp us directly so your enquiry reaches us.",
      },
      { status: 502, headers },
    );
  } finally {
    transport.close();
  }
}

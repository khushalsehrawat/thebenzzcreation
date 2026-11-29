import { ENQUIRY_SERVICES, type EnquiryErrors } from "./enquiry";
import { site } from "../src/lib/site";
const e = (text: string) => text.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export function contactForm(values: Record<string, unknown> = {}, errors: EnquiryErrors = {}) {
  const value = (name: string) => typeof values[name] === "string" ? e(values[name] as string) : "";
  const field = (name: string, label: string, type = "text", required = false, max = 100) => `<label>${label}<input name="${name}" type="${type}" value="${value(name)}" maxlength="${max}"${required ? " required" : ""}${errors[name as keyof EnquiryErrors] ? ` aria-invalid="true" aria-describedby="contact-error-${name}"` : ""}>${error(name)}</label>`;
  const optional = ["phone", "company", "budget", "timeline", "country", "timezone"];
  const error = (name: string) => errors[name as keyof EnquiryErrors] ? `<span class="err" id="contact-error-${name}">${e(errors[name as keyof EnquiryErrors]!)}</span>` : "";
  return `<section class="wrap seo-content contact-enquiry" aria-labelledby="enquiry-title"><h2 id="enquiry-title">Send a project enquiry</h2><p>Only your name, email, service and a short description are needed. ${e(site.replyTime)} This form works without JavaScript.</p><form action="/contact" method="post">
  <div class="f2">${field("name", "Name", "text", true)}${field("email", "Email", "email", true, 254)}</div>
  <label>Service required<select name="service" required><option value="">Choose a service</option>${ENQUIRY_SERVICES.map(service => `<option value="${service.slug}"${values.service === service.slug ? " selected" : ""}>${service.label}</option>`).join("")}</select>${error("service")}</label>
  <label>Project description<textarea name="message" rows="6" minlength="20" maxlength="5000" required>${value("message")}</textarea>${error("message")}</label>
  <details class="more-details"${optional.some(name => value(name)) ? " open" : ""}><summary>Add more details (optional)</summary>
  <div class="f2">${field("phone", "Phone / WhatsApp", "tel", false, 40)}${field("company", "Business or brand", "text", false, 160)}</div>
  <div class="f2">${field("budget", "Budget and currency (e.g. USD 5,000)", "text", false, 120)}${field("timeline", "Preferred timeline", "text", false, 120)}</div>
  <div class="f2">${field("country", "Country")}${field("timezone", "Time zone (e.g. Europe/London)")}</div>
  </details>
  <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
  <label class="consent"><input type="checkbox" name="consent" value="yes" required${values.consent === true ? " checked" : ""}><span>I agree to the <a href="/privacy">privacy policy</a> and to being contacted about this enquiry.</span></label>${error("consent")}
  <button class="btn" type="submit">Send enquiry</button></form>${site.bookingUrl ? `<p><a class="btn o" href="${e(site.bookingUrl)}" target="_blank" rel="noopener noreferrer">Book a strategy call</a></p>` : ""}</section>`;
}

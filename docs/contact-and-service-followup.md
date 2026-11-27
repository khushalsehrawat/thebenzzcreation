# Contact, trust and service follow-up

Implemented in the existing Next.js 16.4.5 application. The previous robots and JSON-LD edits in the working tree are preserved.

## Implemented

- `/contact` has a native HTML form and server-handled POST. It shares the API's origin guard, bounded request reader, validation, honeypot, rate limiter and SMTP delivery. Invalid submissions preserve escaped input and show errors; absent mail configuration returns an honest 503. A success response requires SMTP recipient acceptance, which does not establish inbox placement. POST responses are no-store and noindex. `/contact` uses the default dynamic route behavior because forcing a static route interferes with request headers needed for origin validation.
- The homepage has a native POST fallback to `/contact` alongside its existing JavaScript/Web3Forms flow. Country and time-zone fields are included in both forms, API validation, SMTP text and the browser provider message. Existing INR/USD/GBP/AED/CAD enquiry bands remain; the native contact budget accepts an explicit currency and amount without inventing exchange rates.
- Booking buttons use `site.bookingUrl` when supplied. No invented calendar URL is published.
- `/about` supports verified team experience and LinkedIn fields in addition to the existing names, roles, bios and author-page links. Real authors remain empty until supplied; organization bylines remain accurate.
- `/services/brand-identity` is a real canonical page with Service schema, seven specific FAQs, an existing studio identity sample (`/brand-mark.png`), service-index/footer links and a sitemap entry. The obsolete redirect to UI/UX is removed. The homepage Design and brand detail button points to it while preserving seven animated service previews. The sample is explicitly identified as the studio's own identity, not a fabricated client project.
- Service pages now have seven questions each: three existing scoped questions plus four service-specific questions. The nine-question shared boilerplate generator is removed. Website maintenance questions appear only on the website service. Service heading/CTA casing preserves AI and UI/UX.
- `aiDeliveryEvidence` in `src/lib/site.ts` is a typed, empty slot for a real pilot/demo URL, scope, human-review boundary and observed result. No AI performance result or client delivery was fabricated.
- Organization, WebSite, ProfessionalService, Service, Article and breadcrumb JSON-LD were already present. Real logo, partial confirmed New Delhi address, configured email and actual social profile remain used. Empty street/postal fields are omitted. Existing local schema checks validate syntax, identifiers, required fields and visible FAQ parity.
- Robots uses the exact requested crawler groups and sitemap line. The production-build sitemap now includes the branding page, all 33 published articles and qualifying indexable categories; tags and pagination retain the requested noindex policy.

## Evidence and checks

`tests/contact-native.test.ts` checks native form validation, escaped/preserved international fields, SMTP acceptance using a mocked mail transport, honest unavailable responses, visible native form, branding sample and service-specific FAQ counts. No test mail was sent to a real inbox.

`scripts/contact-check.mjs` loads the contact/branding pages, checks responsive layout and accessibility, then submits the native form with site JavaScript disabled to verify server-side validation and preservation of GBP budget, UK country and Europe/London time zone. Its invalid payload deliberately bypasses browser constraints to reach server validation. Accessibility scans use a separate scripting-enabled context because axe requires script execution; the actual native submission remains JavaScript-free.

Production HTTP, canonical, sitemap, assets, schema and internal links are covered by the existing pre/post-build audits. New checks and screenshots are stored under `artifacts/contact/`.

Passed: production build with 87 public-page HTTP/schema/link checks; TypeScript; 45 unit/API tests; all 23 existing homepage browser regressions; native contact/branding browser checks with preserved international fields, three widths and no detected accessibility violations. ESLint reports no errors and the same two existing unused-variable warnings. SMTP success was tested with a mocked transport, not by sending real email. The native browser test verifies an actual HTTP POST and server validation with JavaScript disabled. It caught the static-route origin failure; removing the static setting fixed it and the check now passes.

## Required real inputs / blocked verification

1. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` and `SMTP_FROM` in the hosting environment. None of the required SMTP settings was present in this local process. Do not paste passwords into chat. Native submissions use SMTP even when the enhanced homepage still uses Web3Forms. After deployment, send an approved real enquiry and verify its receipt, reply-to and every international field in the inbox.
2. Supply the real booking URL and confirm availability/ownership. Its live opening cannot be verified while it is empty.
3. Supply approved team names, roles, experience/bios and LinkedIn links; assign author slugs to three or more posts. Placeholder people cannot satisfy the requested trust evidence.
4. Supply a real AI pilot or working demo, scope, human-review steps and an observed result. Current conceptual previews and website projects are not AI delivery evidence.
5. Optionally supply client-approved brand work to extend the existing studio sample, and the real domain email for consistent contact attribution.
6. Live requests to `/robots.txt` and `/sitemap.xml` were retried through the web tool and remained inaccessible. This does not establish a website outage. Local production checks do not verify the deployed edge.
7. Deployment and external Google Rich Results/Schema.org validation remain pending a deployable mail configuration and real-input handover. No authenticated Google Search Console or Bing Webmaster Tools session is available here; sitemap submission and console Sitemaps reports require verified owner access. Do not claim those submissions or indexing outcomes as complete.

No deployment or push was performed for this follow-up. The user input questions for SMTP/provider, team information, booking URL and delivery evidence remain pending. Do not publish placeholders to make these checks appear complete.

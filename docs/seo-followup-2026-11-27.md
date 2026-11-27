# SEO / AEO / GEO implementation follow-up — 27 November 2026

This implements the supplied 26 November review in the existing repository. No deployment, account changes or indexing submissions were performed. This workspace has no `.git` directory, so a Git diff against the owner's prior revision is unavailable.

## Existing work preserved

The site already serves complete HTML through Next.js Route Handlers, with a shared canonical registry, descriptive service pages, article/FAQ/breadcrumb JSON-LD, article Markdown, RSS, sitemap and robots routes, worldwide positioning, portfolio links, consent controls and substantial automated checks. The authored Markdown articles override matching older TypeScript articles; edits follow that precedence. The existing homepage typography, animations, sections and enquiry flow remain in place. Installed Next.js 16.4.5 Route Handler and metadata guides were consulted before implementation.

## Corrections

| Page | Implemented correction |
| --- | --- |
| `/blog/mobile-app-development-cost-2026` | Removed destructive currency-based replacement. Preserved the original illustrative scope table. Wrote original security, failure testing, privacy/SDK disclosure, account ownership and store-release guidance with primary-source links. |
| `/blog/custom-erp-development-cost` | Restored the authored workstream hours, USD arithmetic, explicit scope/exclusions and contingency example. |
| `/blog/custom-software-development-cost` | Restored the authored hours-times-rate scenarios and worked example. |
| `/blog/website-development-cost-2026` | Added three explicitly hypothetical INR scope budgets and a reproducible calculation, with date, exclusions, tax, ongoing costs and conversion limitations. |
| `/blog/mobile-app-development-companies-worldwide` | Sharpened title/H1 toward international release evaluation. Added market acceptance fixtures, evidence requirements and links to the general agency/process guides. |
| `/blog/website-project-brief` | Expanded the short existing guide with a copyable brief and scoped service-website example. |
| `/blog/page/2`, `/blog/page/3`, `/blog/page/4` | Descriptive H1s and unique titles/descriptions; retained self-canonicals and indexability. Added adjacent previous/next anchors alongside numbered links and `aria-current`. |
| `/` | Retained “Websites that make clients say Yes.” and clarified the adjacent visible description of website development, mobile app development, custom software, e-commerce and AI automation. |

All development budgets are editorial assumptions, not studio packages, surveyed rates or promises. Restored USD examples are accompanied by a dated disclosure, separate from sourced provider account fees. No currency conversions or regional price averages were invented. Article publication dates remain stable; only revised articles receive updated dates. Archive sitemap dates now reflect the newest included article; the homepage reflects its actual revision. Source-note wording in HTML and Markdown no longer implies that every citation was rechecked whenever an article changes.

Primary sources consulted for the app revision:

- [Apple enrollment](https://developer.apple.com/programs/enroll/) and [membership details](https://developer.apple.com/programs/whats-included/): USD 99 per membership year, with local pricing where available.
- [Google Play Console registration](https://support.google.com/googleplay/android-developer/answer/6112435): USD 25 one-time registration; the direct fetch timed out, but Google's indexed help page was retrieved through search.
- [OWASP MASVS](https://mas.owasp.org/MASVS/): mobile security review categories; no certification claim.
- [Google Play Data safety](https://support.google.com/googleplay/android-developer/answer/10787469): declarations include SDK data handling.
- [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/): release preparation and review responsibilities.

## Editorial overlap and URL decisions

The reproducible inventory in `artifacts/editorial-audit.json` covers all 33 published articles, their word counts, headings, FAQ questions, numerical examples, exact repeated paragraphs and five-word body-overlap candidates. Run `npx tsx scripts/editorial-audit.ts` to refresh it. Word counts are diagnostic rather than a quality target.

The original pricing filter substituted the same four paragraphs into four section positions across three articles, including twice in the mobile cost article. Those substantive duplicates are removed. The remaining three exact repeat groups are publisher disclosures and the pricing assumptions disclosure. There are no repeated FAQ questions and no repeated substantial paragraphs within an individual article. Raw similarity scores include disclosures; they are review signals, not evidence that Google considers pages duplicates.

The following intent boundaries cover the entire published library:

| Articles (slugs under `/blog/`) | Distinct reader task and decision |
| --- | --- |
| `choose-software-development-agency` | General complex-project procurement and full-stack responsibility. Retain as the broad agency guide. |
| `software-development-consumer-products`, `dental-software-development-agency-guide`, `food-beverage-software-development-guide` | Product/SKU data, practice-system boundaries and food operations respectively. Retain distinct operational requirements without asserting industry certifications. |
| `web-development-companies-international-businesses`, `offshore-development-studio-checklist` | Website/CMS procurement versus remote-team governance. Retain separate scope. |
| `mobile-app-development-companies-worldwide`, `app-development-agencies-design-engineering-support` | International release acceptance versus discovery/design/engineering/support procurement. Strengthened the former's specific utility and cross-linked the latter. |
| `custom-erp-software-companies-comparison`, `choose-erp-implementation-partner`, `custom-erp-development-cost` | Platform choice, implementation partner selection and budgeting. Retain this staged buyer journey. |
| `crm-software-providers-growing-businesses`, `project-management-software-distributed-international-teams` | CRM record relationships versus distributed task coordination. Retain. |
| `ai-automation-integration-providers`, `ecommerce-development-companies-custom-workflows`, `ui-ux-design-agencies-apps-ecommerce` | Automation implementation sourcing, commerce operations sourcing and design validation sourcing. Retain distinct evaluation tasks. |
| `website-development-cost-2026`, `mobile-app-development-cost-2026`, `custom-software-development-cost` | Different scope and effort models. Repaired budget utility; retain separate URLs. |
| `website-project-brief`, `software-needed-to-start-a-business` | Supplier brief versus choosing a first business toolset. Expanded the brief's practical value. |
| `wordpress-vs-nextjs-vs-shopify`, `shopify-vs-woocommerce-vs-custom-ecommerce`, `custom-software-vs-off-the-shelf` | Publishing platform, commerce operating model and build-versus-buy respectively. Retain. |
| `mobile-app-development-process`, `react-native-vs-native-vs-flutter` | Delivery milestones versus platform engineering tradeoffs. Retain. |
| `ai-automation-for-small-business`, `workflow-automation-where-to-start`, `ai-integration-existing-business-software` | Use-case catalogue, first workflow selection and existing-system integration. Retain distinct implementation stages. |
| `ecommerce-website-india-payment-gateways` | India-specific payment integration questions; useful country scope without fabricated offices. Retain. |
| `seo-checklist-new-business-website`, `seo-aeo-geo-business-website`, `website-maintenance-guide` | Launch checks, discovery evidence/measurement and ongoing operation. Retain. |

No articles were deleted or redirected: the repair preserves useful existing URLs and distinct tasks. Existing permanent legacy redirects remain tested. Query cannibalization cannot be established from topical resemblance alone; review actual Search Console query/page data before merging pages. The international guide's new title still preserves its current URL. Existing portfolio and related-service links are retained throughout; revised guides add relevant next-reading links.

## Validation

- `npm run build`: passed, including content integrity, asset/discovery generation, schema checks and source/built SEO audits. 130 generated entries; 86 canonical public HTML pages checked over production HTTP.
- `npm test`: 38 tests passed, including new pricing preservation, duplicate-paragraph, pagination and RSS regressions.
- `npm run typecheck`: passed.
- `npm run lint`: passed with two existing unused-variable warnings in `lib/agency-guides.ts` and `public/reference/hero-3d.js`; no errors.
- `npm run test:blog`: passed on 37 pages (all 33 articles, the hub and pages 2–4), four widths, seven behavior groups and internal destination checks; no detected accessibility violations or browser errors.
- `npm run test:browser`: all 23 design/conversion/navigation regressions passed, including seven responsive viewport checks and four accessibility scans.
- `npm run test:seo:browser`: all 12 representative page scans passed, plus consent gating, contact events and withdrawal using intercepted analytics traffic.
- Actual local production HTTP: `/robots.txt`, `/sitemap.xml`, `/feed.xml` return 200 with appropriate content types. Sitemap contains all 86 canonical pages including all 33 articles; RSS contains 33 items. Robots allows public crawling and disallows `/api/` and `/mcp`.
- Pages 2–4 return 200. Unsupported page 1 aliases, zero-padded numbers and nonexistent page numbers return 404; navigation uses `/blog` for page one.
- All HTML pages have one H1, unique metadata, correct canonical origin, indexability, valid local JSON-LD, matching FAQ content, and valid internal links/fragments/assets. Article date and citation parity is checked in tests. Existing apex/protocol redirects return 301; legacy Insights redirects are permanent.
- Browser results are recorded in `artifacts/blog/report.json`, `artifacts/browser-report.json` and `artifacts/seo/browser-audit.json`. Automated accessibility checks complement, rather than replace, manual assistive-technology testing.

The browser harness was repaired to match existing pagination, optional analytics configuration, current budget examples, regular navigation URLs and the initially open service accordion. Analytics consent tests use intercepted QA traffic; no real enquiry was sent.

## Modified files

Authored implementation/content: `app/sitemap.ts`, `site/index.html`, `content/blog/website-development-cost-2026.md`, `lib/editorial.ts`, `lib/editorial-pricing.ts`, `lib/editorial-buying-guides.ts`, `lib/resources.ts`, `lib/blog-archives.ts`, `lib/seo.ts`, `lib/editorial-view.ts`, `lib/editorial-markdown.ts`.

Verification/documentation: `scripts/editorial-audit.ts`, `scripts/blog-check.ts`, `scripts/browser-check.mjs`, `tests/seo-followup.test.ts`, `tests/editorial-markdown.test.ts`, this report. The build regenerates `public/llms.txt`, `public/llms-full.txt`, social images and responsive portfolio assets. Generated audit reports/screenshots live under `artifacts/`; `.next/` is local build output. With no Git baseline, regenerated files cannot all be claimed as byte-level changes.

## Live verification and next steps

1. Review this local result and approve deployment separately. No deployment was performed.
2. After deployment, fetch the live robots, sitemap, RSS, homepage, four cost articles and pages 2–4. Verify status, canonical, visible content and edge redirects. Web-tool requests to the live domain were inaccessible and direct HTTPS connection failed here; that is a verification limitation, not proof of an outage. Local production checks do not establish current deployment behavior.
3. No authenticated Search Console connector/session was available. In the verified property, submit the sitemap and inspect representative revised URLs. Compare declared and Google-selected canonicals, rendered content, crawl dates, indexing reasons and last-read sitemap status. The existing [manual console instructions](search-console-setup.md) provide account links. A public verification token does not establish account access.
4. Validate deployed representative articles in Google's Rich Results Test and Schema.org's validator. Local JSON-LD validation does not establish Google eligibility or guarantee search features.
5. Export Search Console query/page/country data before considering consolidation. Watch the two app-agency pages and the ERP cluster for same-query overlap; use actual intent and performance evidence to decide whether a 301 is justified. Monitor USA, UK, Canada, UAE and India alongside worldwide traffic, qualified enquiries and field Core Web Vitals. No ranking improvements are claimed.
6. Confirm provider account fees and policies again before committing a real customer budget. Broad third-party source availability, physical-device Safari and actual Google/Bing crawl behavior require live follow-up.

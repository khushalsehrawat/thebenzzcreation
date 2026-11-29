# SEO patch integration — 29 November 2026

## Scope and diagnosis

Reviewed all 20 file sections of `thebenzzcreations-seo-update.patch`: 18 existing files and two new articles. The working tree was clean at the start. No commit, push or deployment was performed.

The patch targets an older source revision. All 12 existing Markdown article author changes and the agency guide author change were already present verbatim. Founder identity, the GitHub profile, author routes and Person schema were already implemented in a richer form. The current homepage had already removed the entire concept showcase, including the counters the patch removes. Tests had partly adopted founder attribution but retained older content counts and browser expectations.

The repository uses mixed LF and CRLF files. That can affect literal hunk matching, but it does not explain away these semantic differences: the old author values and empty author registry are already gone. No line-ending conversion or force application was used to merge the patch.

## Patch disposition

| Patch target | Result |
| --- | --- |
| `content/blog/ai-integration-existing-business-software.md` | Author already correct; preserved unchanged. |
| `content/blog/custom-software-vs-off-the-shelf.md` | Author already correct; preserved unchanged. |
| `content/blog/ecommerce-website-india-payment-gateways.md` | Author already correct; preserved unchanged. |
| `content/blog/mobile-app-development-process.md` | Author already correct; preserved unchanged. |
| `content/blog/offshore-development-studio-checklist.md` | Author already correct; preserved unchanged. |
| `content/blog/react-native-vs-native-vs-flutter.md` | Author already correct; preserved unchanged. |
| `content/blog/seo-checklist-new-business-website.md` | Author already correct; preserved unchanged. |
| `content/blog/web-development-companies-international-businesses.md` | Author already correct; preserved unchanged. |
| `content/blog/website-development-cost-2026.md` | Author already correct; preserved unchanged. |
| `content/blog/website-maintenance-guide.md` | Author already correct; preserved unchanged. |
| `content/blog/wordpress-vs-nextjs-vs-shopify.md` | Author already correct; preserved unchanged. |
| `content/blog/workflow-automation-where-to-start.md` | Author already correct; preserved unchanged. |
| `content/blog/fixed-price-vs-time-and-materials.md` | Created, preserving the patch's complete 121-line article. |
| `content/blog/website-app-software-one-system.md` | Created, preserving the patch's complete 123-line article. |
| `lib/agency-guides.ts` | Founder author slug already present; preserved unchanged. |
| `site/index.html` | Counter-removal goal already satisfied by the newer homepage; preserved its design and project carousel. |
| `src/lib/site.ts` | Added Clutch to organization `sameAs` and visible social links. Preserved existing founder biography, lead-developer role, GitHub author link, author URL, dates and unrelated configuration. |
| `tests/editorial.test.ts` | Added two articles to expected membership and resolved author schema IDs through the author registry. |
| `tests/publishing-policy.test.ts` | Resolved author schema IDs through the author registry; explicitly tested fallback to Organization for an unregistered author. |
| `tests/seo.test.ts` | Counted author pages from the author registry instead of assuming one author. |

All 12 existing patch articles were checked byte-for-byte against the initial clean HEAD and remain unchanged. Both new articles were checked against the added lines in the patch and match exactly.

## Additional integration files

- `tests/seo-followup.test.ts`: regression coverage for unique new articles, canonical URLs, sitemap membership, author graph resolution, GitHub identity, Clutch visibility and organization identity, founder references and absence of demo counters.
- `scripts/browser-check.mjs`: updated the obsolete homepage title expectation and replaced the removed concept-tabs test with checks for the real portfolio and absence of the old counters. Carousel copies remain supported and are excluded from the original-card count.
- `scripts/seo-check.mjs`: updated stale FAQ counts, noindex archive policy, canonical-only sitemap membership, intentional 301 host redirects and the working RSS destination. These checks still validate rendered pages and HTTP responses. Analytics assertions now distinguish the existing owner-requested loader from consent-gated events, test a single loader per document, and verify consent withdrawal and confirmed-lead events.
- `public/llms-full.txt`: regenerated discovery content containing the new guides and visible Clutch link.
- `next-env.d.ts`: Next.js production build regenerated imports from development route types to production route types.
- `public/social/fixed-price-vs-time-and-materials.jpg` and `-480.webp`, `-800.webp`, `-1200.webp`: generated sharing assets.
- `public/social/website-app-software-one-system.jpg` and `-480.webp`, `-800.webp`, `-1200.webp`: generated sharing assets.

## SEO, AEO, GEO and E-E-A-T

The two new planning guides use the existing editorial renderer, direct answers, FAQs, related-article links, service links, author attribution, publication dates and revision dates. They participate in blog archives, RSS, Markdown alternatives, the sitemap and generated AI discovery content without adding duplicate routes or schema implementations.

Clutch is exposed as the supplied profile link and an organization identity reference. No review count, rating, client result, business statistic or credential was inferred from that link. The existing founder biography, GitHub reference, author page and Article-to-Person references were retained and tested. No duplicate author profile or fabricated Organization rating schema was introduced.

The canonical host remains `https://www.thebenzzcreations.com`. The generated registry contains 90 public pages and the sitemap includes 65 indexable canonical URLs. The published article collection contains 35 articles. Intentional noindex archives remain outside the sitemap.

## Validation

| Check | Result |
| --- | --- |
| npm run lint | Passed: zero errors; two existing unused-variable warnings in lib/agency-guides.ts and public/reference/hero-3d.js. |
| npm run typecheck | Passed, including after the production build. |
| npm test | All 46 tests passed. |
| npm run content:check | All 14 Markdown guides passed content requirements, including both new articles. |
| npm run assets:seo | Generated social/responsive assets successfully. |
| npm run discovery:generate | Regenerated discovery content from 35 articles. |
| npm run schema:check | Passed for all 90 registered pages. |
| npm run seo:check | Passed metadata, H1, canonical, JSON-LD, links/fragments, assets, sitemap and crawler checks for all 90 pages. |
| npm run sitemap:sync | Confirmed 65 canonical indexable URLs; sitemap is generated directly. |
| npm run build | Passed compilation, TypeScript and generation of 136 static pages. |
| npm run seo:check:built | Passed production HTTP route, 301 and 404 checks as the build's postbuild step. |
| npm run test:browser | All 23 checks passed, including seven viewport widths, navigation, keyboard behavior, forms, reduced motion and accessibility. |
| npm run test:blog | Passed all 39 pages and seven behavior groups; no browser errors. Includes all 35 articles at four viewport widths and accessibility checks. |
| npm run test:seo:browser | Passed 12 routes at three viewport widths, accessibility and consent/CTA checks. |
| npm run test:seo | Corrected stale assertions; full run passed all 90 metadata checks, sitemap, redirects, no-JavaScript content, internal links/fragments and assets. Desktop accessibility checks passed up to the point of interruption. The overlapping broad accessibility sweep was stopped to honor the request to finish quickly; it is not reported as a completed full-suite pass. All six remaining analytics/runtime/performance checks passed separately with SEO_TEST_FILTER. |
| npm run lighthouse | Completed nine runs across three routes. The homepage failed the configured 2000 ms LCP budget at about 2121 ms. A one-run homepage confirmation measured about 2127 ms and also failed that budget. Other assertions passed. |

Machine-readable browser reports and screenshots are under the ignored artifacts/ directory. The browser suite reports are artifacts/browser-report.json, artifacts/blog/report.json and artifacts/seo/browser-audit.json. Lighthouse reports are under artifacts/lighthouse/. Filtered SEO results are in artifacts/seo-targeted-report.json; the interrupted full sweep does not produce a completed full-suite report.

The remaining performance issue is the homepage LCP budget, not a build or functional failure. This integration did not change the homepage design or animation implementation. No threshold was loosened to hide the result.

## Preserved or deliberately omitted

The older founder biography and older page revision dates in the patch were not substituted for the richer current values. The deleted concept showcase was not restored. Already-correct author metadata was not rewritten. No unrelated styling, animation, responsive layout, branding, enquiry flow or feature was changed.

Existing incomplete trust fields, such as personal LinkedIn, approved client quotes, measured outcomes, street address and case-study evidence, remain unfilled rather than invented. IndexNow configuration and sending an external ping are outside this integration.

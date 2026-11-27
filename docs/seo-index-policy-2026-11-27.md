# Index policy, publishing and trust implementation — 27 November 2026

This report supersedes the archive-indexing recommendations in the earlier follow-up. The new user request explicitly requires tags and pagination to be noindex. No deployment or external account changes were performed. This folder has no `.git`, so logical commits could not be created; no repository or artificial history was initialized.

## Repository inspection

Next.js **16.4.5**, React **19.3.1**, App Router. Public documents use Route Handlers and shared server-rendered HTML templates in `lib/seo.ts`, not React page components. HTML metadata and schema therefore belong in that renderer; adding layout metadata alone would not control these documents. Blog content combines TypeScript-authored guides and Markdown in `content/blog/`, with Markdown overriding the same slug. Taxonomies and pagination derive from the published article set. Sitemap/robots use Next metadata routes; RSS and article Markdown use static Route Handlers. The installed Next.js Route Handler and robots guides were reviewed.

## 1. Index bloat and archive presentation

All `/blog/tag/*` and `/blog/page/N` pages now render `noindex,follow`. Category archives render `index,follow` only with at least three published posts. The same `robots` object drives sitemap inclusion; these routes remain crawlable and keep their URLs and self-referencing canonicals.

The sitemap now has **61** canonical URLs, compared with 86 public HTML pages. It retains all **33** published articles and six qualifying categories. The five categories currently below the threshold are Startup Technology, UI/UX Design, Website Development, Website Costs and Technology Comparisons. Counts and eligibility update automatically with publication.

Every category and tag has an explicit `displayName` and preserved slug in `lib/blog-taxonomy.ts`. Archive titles/H1s/descriptions use these labels. Archive layouts no longer duplicate the first post as both a feature and list card. Category/tag link rows now show categories only, with readable labels. Numbered and adjacent pagination links remain available; page two canonicalizes to itself even though it is noindex.

## 2. Sitemap, dates and robots

`app/sitemap.ts` filters the public registry by indexability. Article lastmod comes from the real `updated` value. Static pages use an explicit revision ledger in `src/lib/site.ts`; entries dated 27 November reflect this actual shared navigation/footer/content revision, not a runtime timestamp. Archives use the latest included article revision or their fixed presentation revision. Configured author pages use their recorded `updated` date. Missing date entries fail validation instead of falling back to the build date.

The legacy robots `Host:` line is removed. All existing crawler allow rules, including AI crawlers, `/api/` and `/mcp` disallows and the Sitemap declaration remain. A production HTTP assertion confirms that `/?service=websites#contact` retains `https://www.thebenzzcreations.com/` as canonical.

## 3. Encoding

The revision footer now uses `&middot;` instead of the literal `?`. Article topic rows were changed to category-only links, removing the broken tag separator. Other link rows use proper middle dots. Rendered documents declare UTF-8 and HTML Route Handlers return `text/html; charset=utf-8`. Actual local production responses were checked.

## 4. On-page changes

The original animated “Websites that make clients say Yes.” slogan remains visually intact, with the same typography and animation selectors moved to `.hero-slogan`. The former small subline is now the single visible H1: **Website & app development studio for businesses worldwide**. Its type treatment remains that of the original subline.

Service titles now describe distinct intents (websites, Android/iOS, dashboards/portals, automation, commerce integrations, product design and technical SEO). All seven remain below 60 characters; descriptions remain within 120–160. Inner pages inherit the homepage Blog navigation link.

`seo-aeo-geo-business-website` is now in Development Guides. Its May 2026 FAQ-retirement claim is supported by [Google's May changelog](https://developers.google.com/search/updates#may-2026): the 8 May entry states that the feature stopped appearing on 7 May. The article source previously pointed to June's documentation-removal entry; it now points to May. No other article body copy was rewritten in this task.

The enquiry budget select has accessible INR, USD, GBP, AED and CAD groups. Bands indicate the visitor's budget; they are not studio prices, equivalent conversions or market-rate claims. Submitted values carry the currency code through the existing form payload.

## 5. Structured data

Organization and WebSite remain server-rendered on all pages. ProfessionalService appears on the homepage with worldwide coverage and the five priority countries. Service nodes link to Organization; inner pages retain breadcrumbs. Articles retain real publication/modification dates, headline, publisher, image and canonical page reference.

Configured authors produce Person nodes and matching visible bylines; organization attribution remains the default. Empty address fields are omitted from schema. FAQ nodes continue to match visible expandable FAQs and carry no rich-result promise. JSON syntax, required fields, entity IDs, visible FAQ parity and canonical metadata are checked in the build.

## 6. Trust data without fabrication

`src/lib/site.ts` is the single input location for the new owner-supplied identity, author and case-study information:

- `authors`: real slug, name, role, bio, optional LinkedIn, sameAs and modified date. Empty by default. A verified configured author gets an `/authors/<slug>` page and an About team entry; no placeholder person is published.
- `domainEmail`: empty TODO; the existing Gmail remains the fallback. Templates, server enquiry configuration and browser delivery-error text use the effective configured email.
- `site.address`: confirmed New Delhi/Delhi/India retained; street/postal-code TODOs remain empty and unpublished until supplied.
- `site.socialLinks` / `site.sameAs`: existing Instagram retained; add only genuine profile URLs. The new footer block renders only configured social links.
- `caseStudies`: optional screenshots with alt text/dimensions, attributable client quote, outcomes and metrics with context/source. Empty entries render no extra sections. No testimonials or results were generated.

Existing portfolio/demo URLs remain unchanged. Moving SwiftPDF and the therapist demos from GitHub Pages to a brand domain/subdomain is recorded as an owner action.

## 7. Publishing guardrails

All 12 Markdown files now contain `publishDate`, initialized to their original publication date. The build compares dates to the UTC calendar date, omits future posts from routes/archives/sitemap/RSS/discovery, and suppresses an older version with the same slug. Related links to scheduled content are withheld; inline links retain readable text without dead anchors. Publication requires a new build on or after the scheduled date. No scheduler or deployment was added.

The build fails for noindex sitemap entries, non-HTTPS/non-www URLs, query/fragment sitemap URLs, duplicate titles/descriptions, titles above 60 characters, invalid/missing modified dates, missing static revision dates, and sitemap coverage mismatches. Scheduled Markdown is parsed and validated without being published. The fixed twelve-post content-check assumption was removed so publication counts can vary.

## Verification and files

`npm run build` runs content integrity, generated assets/discovery, JSON-LD validation and source/production HTTP SEO checks. Unit tests cover the category threshold, sitemap/noindex agreement, archive uniqueness/canonicals, scheduled overrides, date validation, negative publishing guardrails, authorship fallback, optional sections and budget currency groups. Browser artifacts are stored under `artifacts/`.

Completed checks:

- `npm test`: **42 passed**.
- `npm run typecheck`: passed.
- `npm run lint`: no errors; two existing unused-variable warnings in `lib/agency-guides.ts` and `public/reference/hero-3d.js`.
- `npm run build`: passed, including content checks, generation, JSON-LD checks, publishing guardrails and production HTTP checks across **86** public pages.
- `npm run test:blog`: **37 pages**, four widths, seven behavior groups and 76 internal destinations passed; no detected accessibility violations or runtime errors.
- `npm run test:browser`: **23 passed**, including mobile/desktop navigation, form success/failure with mocked delivery, reduced motion, responsive layout and four accessibility scans.
- `npm run test:seo:browser`: **12 representative pages** plus intercepted analytics/consent checks passed.
- Actual production-build HTTP checks for nine endpoints are recorded in `artifacts/seo/index-policy-http.json`, including tag/pagination noindex, thin/qualifying categories, the clean homepage canonical for an enquiry query and the 61-entry sitemap. Robots has no Host line. No real enquiry or analytics event was sent.

Screenshot artifacts retain the original large animated slogan and the smaller service H1. Automated accessibility/layout checks are not a full manual accessibility certification. Earlier failed browser runs exposed social-link target spacing and an outdated test selector for the moved slogan; both were corrected and the affected suites rerun successfully.

Changed source/config:

- `src/lib/site.ts`
- `lib/blog-taxonomy.ts`, `lib/blog-archives.ts`, `lib/page-dates.ts`
- `lib/publication.ts`, `lib/content-loader.ts`, `lib/editorial-types.ts`, `lib/resources.ts`
- `lib/authors.ts`, `app/authors/[slug]/route.ts`
- `lib/seo.ts`, `lib/seo-content.ts`, `lib/seo-guardrails.ts`, `lib/enquiry.ts`
- `lib/editorial-view.ts`, `lib/editorial-markdown.ts`, `lib/agency-guides.ts`
- `app/sitemap.ts`, `app/robots.ts`, `site/index.html`
- All 12 `content/blog/*.md` frontmatters (`publishDate` only)
- `public/reference/design.css`, `alignment.css`, `seo.css`, `enquiry.js`

Changed checks/docs:

- `scripts/seo-audit.ts`, `scripts/content-check.ts`, `scripts/render-pages.ts`, `scripts/browser-check.mjs`
- `tests/publishing-policy.test.ts`, `tests/agents.test.ts`, `tests/resources.test.ts`, `tests/seo-followup.test.ts`
- `content/README.md`, `docs/TODO-MANUAL.md`, this report

The build regenerates public discovery files and social/portfolio assets. `.next/` and `artifacts/` are local outputs. With no Git baseline, regenerated files are not all claimed as byte-level changes.

## Owner TODO checklist and limitations

- [ ] Supply author names, roles, biographies, LinkedIn/sameAs, publication permission and revision dates.
- [ ] Supply real LinkedIn/GitHub/other social URLs.
- [ ] Supply public street address and postal code; no overseas offices are implied.
- [ ] Supply the domain-based email and confirm inbox delivery.
- [ ] Supply approved case-study screenshots, quotes/attribution, outcomes and evidence for metrics.
- [ ] Move SwiftPDF and therapist GitHub Pages demos to the brand domain/subdomain, with a separate migration/redirect plan.
- [ ] Approve deployment separately, then check the live sitemap and raw metadata. No deployment was performed.
- [ ] Verify Search Console access/indexing and Google-selected canonicals; local noindex does not instantly remove already indexed pages. Do not block archive crawling in robots, since crawlers need to read noindex.
- [ ] Rebuild when a scheduled post becomes due; static content does not publish merely because the clock advances.

Commits could not be created because `.git` is absent. Live deployment behavior and authenticated console data were not established by local tests. No ranking or traffic improvement is claimed.

## Exact post-deployment spot checks

1. https://www.thebenzzcreations.com/sitemap.xml — only indexable canonical URLs; real lastmod dates.
2. https://www.thebenzzcreations.com/robots.txt — no Host line; preserved allow/disallow/Sitemap rules.
3. https://www.thebenzzcreations.com/blog/tag/payments — noindex,follow; self-canonical; one card per post.
4. https://www.thebenzzcreations.com/blog/page/2 — noindex,follow; self-canonical; working pagination.
5. https://www.thebenzzcreations.com/ — service H1, visible slogan and homepage JSON-LD.
6. https://www.thebenzzcreations.com/services/website-development — distinct metadata, Blog nav, Service/breadcrumb JSON-LD.
7. https://www.thebenzzcreations.com/blog/seo-aeo-geo-business-website — corrected category/source, author fallback and Article/visible-FAQ JSON-LD.

View source on the HTML pages to inspect the JSON-LD, meta robots and canonical. Also check `https://www.thebenzzcreations.com/?service=websites#contact` against the clean homepage canonical.

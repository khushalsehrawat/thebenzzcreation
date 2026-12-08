import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { insights } from "../lib/resources";
import { publicPages, SITE_ORIGIN } from "../lib/seo-content";
import { archivesFor, archiveMetadata } from "../lib/blog-archives";
import { renderBlogArchive, renderHome, renderService, renderResource, schemaFor, renderInformation, caseStudyMarkup } from "../lib/seo";
import { parseArticleSources } from "../lib/content-loader";
import { selectPublishedArticles } from "../lib/publication";
import { validatePublishing } from "../lib/seo-guardrails";
import { authors, caseStudies, site } from "../src/lib/site";
import { findAuthor } from "../lib/authors";
import sitemap from "../app/sitemap";
import robots from "../lib/robots";

test("blog publication dates start on 4 November with two articles per day", () => {
  const dates = insights.map(article => article.published).sort();
  assert.equal(dates[0], "2026-11-04");
  for (const [index, date] of dates.entries()) {
    assert.equal(date, new Date(Date.UTC(2026, 10, 4 + Math.floor(index / 2))).toISOString().slice(0, 10));
  }
});

test("archive policy follows published membership, excludes noindex URLs and retains self-canonicals", async () => {
  const entries = sitemap();
  for (const archive of archivesFor(insights)) {
    const expected = archive.kind === "category" && archive.articles.length >= 3;
    assert.equal(archiveMetadata(archive).robots.index, expected, archive.path);
    assert.equal(entries.some(entry => entry.url === SITE_ORIGIN + archive.path), expected);
    const html = (await renderBlogArchive(archive.path))!;
    assert.ok(html.includes(`content="${expected ? "index" : "noindex"},follow`));
    assert.ok(html.includes(`rel="canonical" href="${SITE_ORIGIN}${archive.path}"`));
    assert.ok(!html.includes('class="wrap editorial-feature"'));
    assert.equal((html.match(/data-article /g) || []).length, archive.articles.length);
    assert.ok(!html.includes("Guides guides"));
  }
  // A category automatically crosses the threshold when its third post is published.
  const examples = [0, 1, 2].map(index => ({ ...insights[0], slug: `test-${index}` }));
  const category = (length: number) => archivesFor(examples.slice(0, length)).find(item => item.kind === "category")!;
  assert.equal(archiveMetadata(category(2)).robots.index, false);
  assert.equal(archiveMetadata(category(3)).robots.index, true);
  assert.ok(!("host" in robots()));
});

test("future Markdown is excluded without falling back to an older article or dangling related link", () => {
  const file = "website-development-cost-2026.md";
  const source = readFileSync(`content/blog/${file}`, "utf8");
  const future = [{ file, source: source.replace(/"publishDate":\s*"[^"]+"/, '\"publishDate\": \"2099-01-01\"') }];
  assert.equal(parseArticleSources(future, { today: "2026-11-27" }).length, 0);
  const scheduled = parseArticleSources(future, { includeScheduled: true });
  assert.equal(scheduled.length, 1);
  const published = selectPublishedArticles(insights, scheduled, "2026-11-27");
  assert.ok(!published.some(article => article.slug === scheduled[0].slug));
  assert.ok(!published.some(article => article.related.includes(scheduled[0].slug)));
  assert.equal(parseArticleSources(future, { today: "2099-01-01" }).length, 1);
  assert.throws(() => parseArticleSources([{ file, source: source.replace(/"updated":\s*"[^"]+"/, '\"updated\": \"\"') }]), /invalid updated/);
});

test("build guardrails reject noindex/noncanonical sitemap entries, duplicate metadata and missing dates", () => {
  const entries = sitemap();
  validatePublishing(publicPages, entries, insights);
  const noindex = publicPages.find(page => page.robots?.index === false)!;
  assert.throws(() => validatePublishing(publicPages, [...entries, { url: SITE_ORIGIN + noindex.path, lastModified: "2026-11-27" }], insights), /Noindex/);
  assert.throws(() => validatePublishing(publicPages, [{ ...entries[0], url: entries[0].url.replace("https://www.", "http://") }], insights), /canonical HTTPS/);
  assert.throws(() => validatePublishing([...publicPages, { ...publicPages[0], path: "/test" }], entries, insights), /duplicate title/);
  assert.throws(() => validatePublishing([{ ...publicPages[0], title: "x".repeat(61) }], [], insights), /title/);
  assert.throws(() => validatePublishing(publicPages, entries, [{ ...insights[0], updated: "" }]), /modified date/);
});

test("visible identity, international budget bands, category navigation and optional trust fields are consistent", async () => {
  const home = await renderHome();
  assert.match(home, /<h1 class="h2s fi">Websites, apps and custom software for businesses in India and worldwide<\/h1>/);
  assert.ok(!/Demo data/.test(home), "homepage must not show demo counters");
  assert.match(home, /Concept demos, not client projects/);
  assert.match(home, /Khushal Sehrawat/);
  assert.match(home, /class="hero-slogan"/);
  for (const currency of ["INR", "USD", "GBP", "AED", "CAD"]) assert.ok(home.includes(`<optgroup label="${currency}">`));
  assert.match(home, /<meta charset="utf-8">/);
  assert.doesNotMatch(home, /Last updated|seo-revision/);
  const service = (await renderService("website-development"))!;
  assert.match(service, /<a href="\/blog">Blog<\/a>/);
  const archive = (await renderBlogArchive("/blog/tag/payments"))!;
  assert.match(archive, /<h1>Payments: topic articles<\/h1>/);
  const row = archive.match(/<nav[^>]+aria-label="Blog categories">([\s\S]*?)<\/nav>/)![1];
  assert.ok(!row.includes("/blog/tag/"));
  assert.ok(!home.includes('id="team-title"'));
  for (const slug of Object.keys(caseStudies)) assert.equal(caseStudyMarkup(slug), "");
  const article = insights[0];
  const node = (): { author: unknown } => schemaFor(publicPages.find(page => page.path === `/blog/${article.slug}`)!, [["Home", "/"]])["@graph"].find(node => node["@type"] === "BlogPosting") as { author: unknown };
  assert.deepEqual(node().author, { "@id": findAuthor(article.author) ? `${SITE_ORIGIN}/authors/${article.author}#person` : SITE_ORIGIN + "/#organization" });
  const original = article.author;
  authors.push({ slug: "qa-author", name: "QA Author", role: "Test fixture", bio: "Test-only biography", sameAs: [], updated: "2026-11-27" });
  try {
    article.author = "qa-author";
    assert.deepEqual(node().author, { "@id": SITE_ORIGIN + "/authors/qa-author#person" });
    assert.ok((await renderResource(`/blog/${article.slug}`))!.includes('href="/authors/qa-author">QA Author'));
    assert.ok((await renderInformation("/about")).includes('id="founder-title"'));
    article.author = "unregistered-author";
    assert.deepEqual(node().author, { "@id": SITE_ORIGIN + "/#organization" });
  } finally { authors.pop(); article.author = original; }
  assert.equal(site.email, site.domainEmail || site.fallbackEmail);
});

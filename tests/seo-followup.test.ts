import assert from "node:assert/strict";
import test from "node:test";
import { insights } from "../lib/resources";
import { archivesFor, PAGE_SIZE } from "../lib/blog-archives";
import { renderBlogArchive, renderResource } from "../lib/seo";
import { articleMarkdown } from "../lib/editorial-markdown";
import { SITE_ORIGIN } from "../lib/seo-content";
import { GET as feed } from "../app/feed.xml/route";

test("pricing figures survive in HTML and Markdown without replacing release advice", async () => {
  for (const slug of ["mobile-app-development-cost-2026", "custom-erp-development-cost", "custom-software-development-cost", "website-development-cost-2026"]) {
    const article = insights.find(item => item.slug === slug)!;
    const html = (await renderResource(`/blog/${slug}`))!;
    const markdown = articleMarkdown(article, SITE_ORIGIN);
    assert.match(html, /(?:USD|INR)\s?[\d]/, slug);
    assert.match(markdown, /(?:USD|INR)\s?[\d]/, slug);
    assert.match(html, /27 November 2026/);
    assert.match(html, /illustrative/i);
    assert.doesNotMatch(html, /withheld until owner approval/);
  }
  const app = insights.find(item => item.slug === "mobile-app-development-cost-2026")!;
  const security = app.sections.find(([heading]) => heading === "Security, reliability and store release")![1];
  for (const phrase of ["revoked sessions", "physical devices", "account deletion", "Data safety", "USD 99", "USD 25", "reviewer access", "older app versions"]) assert.ok(security.includes(phrase), phrase);
  assert.ok(app.sources.some(source => source.url === "https://mas.owasp.org/MASVS/"));
});

test("published articles do not repeat substantive paragraphs within a page", () => {
  for (const article of insights) {
    const paragraphs = article.sections.flatMap(([, body]) => [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)]
      .map(match => match[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
      .filter(text => text.split(" ").length >= 30));
    assert.equal(new Set(paragraphs).size, paragraphs.length, article.slug);
  }
});

test("all paginated archives describe their content and link to adjacent self-canonical pages", async () => {
  const pages = archivesFor(insights).filter(item => item.kind === "page");
  const covered: string[] = insights.slice(0, PAGE_SIZE).map(article => article.slug);
  for (const archive of pages) {
    const number = Number(archive.path.split("/").at(-1));
    const html = (await renderBlogArchive(archive.path))!;
    assert.match(html, new RegExp(`<h1>Website, app and software planning guides[^<]*Page ${number}</h1>`));
    assert.ok(html.includes(`rel="canonical" href="${SITE_ORIGIN}${archive.path}"`));
    assert.match(html, /name="robots" content="noindex,follow/);
    assert.match(html, /rel="prev"/);
    assert.equal(html.includes('rel="next"'), number < pages.length + 1);
    assert.ok(html.includes(`href="${archive.path}" aria-current="page"`));
    covered.push(...archive.articles.map(article => article.slug));
  }
  assert.deepEqual(covered, insights.map(article => article.slug));
  assert.equal(await renderBlogArchive("/blog/page/999"), undefined);
  assert.equal(await renderBlogArchive("/blog/page/02"), undefined);
});

test("RSS includes every canonical article once with stable published dates and updated summaries", async () => {
  const response = feed();
  assert.equal(response.headers.get("content-type"), "application/rss+xml; charset=utf-8");
  const xml = await response.text();
  assert.equal((xml.match(/<item>/g) || []).length, insights.length);
  for (const article of insights) {
    assert.equal(xml.split(`<guid isPermaLink="true">${SITE_ORIGIN}/blog/${article.slug}</guid>`).length, 2);
    assert.ok(xml.includes(`<pubDate>${new Date(article.published).toUTCString()}</pubDate>`));
  }
  assert.doesNotMatch(xml, /withheld until owner approval/);
});

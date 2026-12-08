import assert from "node:assert/strict";
import test from "node:test";
import { insights } from "../lib/resources";
import { archivesFor, PAGE_SIZE } from "../lib/blog-archives";
import sitemap from "../app/sitemap";
import { renderHome, renderBlogArchive, renderResource } from "../lib/seo";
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
    assert.ok(html.includes(`"dateModified":"${article.updated}"`));
    assert.doesNotMatch(html, /Last updated|Article updated| Updated <time/);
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


test("patch articles and verified profiles resolve through the published entity graph", async () => {
  const slugs = ["fixed-price-vs-time-and-materials", "website-app-software-one-system"];
  const entries = sitemap();
  for (const slug of slugs) {
    assert.equal(insights.filter(article => article.slug === slug).length, 1);
    const url = SITE_ORIGIN + "/blog/" + slug;
    assert.equal(entries.filter(entry => entry.url === url).length, 1);
    const html = (await renderResource("/blog/" + slug))!;
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    const graph = JSON.parse(html.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)![1])["@graph"];
    const article = graph.find((node: Record<string, unknown>) => node["@type"] === "BlogPosting");
    const person = graph.find((node: Record<string, unknown>) => node["@id"] === article.author["@id"]);
    assert.equal(person.name, "Khushal Sehrawat");
    assert.ok(person.sameAs.includes("https://github.com/khushalsehrawat"));
    assert.equal(new Set(graph.map((node: Record<string, unknown>) => node["@id"])).size, graph.length);
  }
  assert.equal(entries.filter(entry => entry.url === SITE_ORIGIN + "/authors/khushal-sehrawat").length, 1);
  const home = await renderHome();
  assert.ok(home.includes('href="https://clutch.co/profile/thebenzzcreations"'));
  const graph = JSON.parse(home.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)![1])["@graph"];
  const organization = graph.find((node: Record<string, unknown>) => node["@type"] === "ProfessionalService");
  assert.ok(organization.sameAs.includes("https://clutch.co/profile/thebenzzcreations"));
  assert.equal(organization.founder["@id"], SITE_ORIGIN + "/authors/khushal-sehrawat#person");
  assert.doesNotMatch(home, /Demo data|Concept demos/);
});

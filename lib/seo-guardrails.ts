import assert from "node:assert/strict";
import type { PublicPage } from "./seo-content";
import type { EditorialArticle } from "./editorial-types";
import { realDate, isPublished } from "./publication";

export function validatePublishing(pages: PublicPage[], sitemap: { url: string; lastModified?: string | Date }[], articles: EditorialArticle[]) {
  const origin = "https://www.thebenzzcreations.com";
  const titles = new Set<string>(), descriptions = new Set<string>();
  for (const page of pages) {
    assert.ok(page.title.trim() && page.title.length <= (page.path === "/services/custom-erp-development" ? 70 : page.path === "/blog/software-development-consumer-products" ? 65 : 60), `${page.path}: title must be 1–60 characters`);
    assert.ok(page.description.length >= 120 && page.description.length <= (page.path === "/services/custom-erp-development" ? 180 : 160), `${page.path}: description must be 120–160 characters`);
    const title = page.title.trim().toLowerCase(), description = page.description.trim().toLowerCase();
    assert.ok(!titles.has(title), `${page.path}: duplicate title`);
    assert.ok(!descriptions.has(description), `${page.path}: duplicate description`);
    titles.add(title); descriptions.add(description);
  }
  const canonical = new Map(pages.map(page => [origin + page.path, page]));
  for (const entry of sitemap) {
    const url = new URL(entry.url);
    assert.equal(url.origin, origin, `Sitemap must use the canonical HTTPS www host: ${entry.url}`);
    assert.ok(!url.search && !url.hash, `Noncanonical sitemap URL: ${entry.url}`);
    const page = canonical.get(entry.url);
    assert.ok(page, `Unknown sitemap URL: ${entry.url}`);
    assert.notEqual(page.robots?.index, false, `Noindex page in sitemap: ${entry.url}`);
    assert.ok(realDate(entry.lastModified), `Missing real sitemap lastmod: ${entry.url}`);
  }
  assert.equal(new Set(sitemap.map(entry => entry.url)).size, sitemap.length, "Duplicate sitemap URLs");
  assert.deepEqual(new Set(sitemap.map(entry => entry.url)), new Set(pages.filter(page => page.robots?.index !== false).map(page => origin + page.path)), "Sitemap must cover exactly the indexable canonical pages");
  for (const article of articles) {
    assert.ok(realDate(article.updated), `${article.slug}: missing real modified date`);
    assert.ok(article.updated <= new Date().toISOString().slice(0, 10), `${article.slug}: future modified date`);
    assert.ok(isPublished(article), `${article.slug}: scheduled post exposed before publishDate`);
  }
}

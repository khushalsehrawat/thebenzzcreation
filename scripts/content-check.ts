import assert from "node:assert/strict";
import { loadArticles } from "../lib/content-loader";
import { articleText } from "../lib/editorial-types";
const articles = loadArticles({ includeScheduled: true });
// These guides retain their original detail plus the December search-question expansion.
const expandedWordLimits: Record<string, number> = {
  "ai-automation-for-small-business": 2900,
  "custom-erp-development-cost": 2900,
  "website-maintenance-guide": 2400,
  "workflow-automation-where-to-start": 2200,
  "fixed-price-vs-time-and-materials": 2100,
  "mobile-app-development-cost": 2300,
};
for (const article of articles) {
  const words = articleText(article).trim().split(/\s+/).length;
  const maximum = expandedWordLimits[article.slug] ?? 1800;
  assert.ok(words >= 1200 && words <= maximum, `${article.slug}: ${words} words, expected 1200–${maximum}`);
  assert.ok(article.faqs.length >= 3 && article.tags?.length && article.author);
  assert.ok(article.related.length >= 2 && article.service);
  assert.ok(new Date(article.updated).getTime() <= Date.now(), article.slug);
}
console.log(`PASS ${articles.length} starter guides within authored word limits, with author, dates, tags, FAQs and related links.`);

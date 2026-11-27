import { mkdirSync, writeFileSync } from "node:fs";
import { insights } from "../lib/resources";
import { articleText } from "../lib/editorial-types";

const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const paragraphs = insights.flatMap(article => article.sections.flatMap(([heading, body]) =>
  [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(match => ({ slug: article.slug, heading, text: plain(match[1]) }))));
const repeated = new Map<string, typeof paragraphs>();
for (const paragraph of paragraphs.filter(item => item.text.split(" ").length >= 30)) {
  const key = paragraph.text.toLowerCase();
  repeated.set(key, [...(repeated.get(key) || []), paragraph]);
}
const duplicates = [...repeated.values()].filter(group => group.length > 1);
const shingles = (value: string) => {
  const words = plain(value).toLowerCase().split(/\W+/);
  return new Set(words.slice(0, -4).map((_, index) => words.slice(index, index + 5).join(" ")));
};
const bodies = insights.map(article => ({ slug: article.slug, set: shingles(article.sections.map(section => section[1]).join(" ")) }));
const overlaps = bodies.flatMap((a, index) => bodies.slice(index + 1).map(b => ({ a: a.slug, b: b.slug,
  score: [...a.set].filter(word => b.set.has(word)).length / Math.min(a.set.size, b.set.size) })))
  .filter(pair => pair.score >= 0.08).sort((a, b) => b.score - a.score);
const faqs = new Map<string, string[]>();
for (const article of insights) for (const faq of article.faqs) {
  const key = faq.question.toLowerCase();
  faqs.set(key, [...(faqs.get(key) || []), article.slug]);
}
const report = { date: "2026-11-27", articles: insights.map(article => ({ slug: article.slug,
  title: article.title, h1: article.h1, words: articleText(article).split(/\s+/).length,
  sections: article.sections.map(([heading]) => heading), faqs: article.faqs.map(faq => faq.question),
  costExamples: /(?:USD|INR|GBP|CAD|AED)\s?[\d]/.test(articleText(article)) })),
  duplicateParagraphs: duplicates, overlappingBodies: overlaps,
  repeatedFaqQuestions: [...faqs].filter(([, slugs]) => slugs.length > 1) };
mkdirSync("artifacts", { recursive: true });
writeFileSync("artifacts/editorial-audit.json", JSON.stringify(report, null, 2));
console.log(`Reviewed ${insights.length} articles; ${duplicates.length} repeated paragraph groups; ${overlaps.length} body-overlap candidates; ${report.repeatedFaqQuestions.length} repeated FAQ questions. Details: artifacts/editorial-audit.json`);

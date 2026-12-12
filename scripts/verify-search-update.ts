import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { renderedPages } from "./render-pages";
import { publicPages, SITE_ORIGIN } from "../lib/seo-content";
import { insights } from "../lib/resources";
import { lastContentChange } from "../lib/page-dates";
import sitemap from "../app/sitemap";

const updated = "2026-12-12";
const paths = [
  "/services/custom-erp-development", "/services/ecommerce-development",
  "/blog/software-development-consumer-products", "/blog/custom-erp-software-companies-comparison",
  "/blog/ecommerce-development-companies-custom-workflows", "/blog/choose-erp-implementation-partner",
  "/blog/custom-software-development-cost", "/blog/custom-erp-development-cost",
];
type SchemaNode = { "@type": string; dateModified?: string; mainEntity?: { name: string; acceptedAnswer: { text: string } }[] };
function graph(html: string): SchemaNode[] {
  return [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => JSON.parse(match[1])["@graph"] || []);
}

async function main() {
  const pages = await renderedPages();
  for (const [url, html] of pages) assert.ok(!html.includes("TO CONFIRM"), `Placeholder: ${url}`);
  for (const path of paths) {
    assert.ok(pages.has(path), `Missing page: ${path}`);
    assert.equal(lastContentChange(path), updated, `Date: ${path}`);
    for (const node of graph(pages.get(path)!).filter(node => ["WebPage", "BlogPosting"].includes(node["@type"]))) {
      assert.equal(node.dateModified, updated, `Schema date: ${path}`);
    }
  }
  const erp = pages.get(paths[0])!;
  assert.ok(erp.includes("<title>Custom &amp; Bespoke ERP Software Development | TheBenzzCreations</title>"));
  assert.ok(erp.includes("<h1>Custom ERP Software Development</h1>"));
  for (const heading of ["What is bespoke ERP software?", "Custom ERP vs off-the-shelf ERP", "Modules we can build", "How a custom ERP project runs", "Is custom ERP right for you?", "FAQ"]) {
    assert.ok([...erp.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].some(match => match[1] === heading), heading);
  }
  for (const type of ["Service", "FAQPage", "BreadcrumbList"]) assert.ok(graph(erp).some(node => node["@type"] === type), type);
  const erpFaq = graph(erp).find(node => node["@type"] === "FAQPage")!.mainEntity!;
  assert.equal(erpFaq.length, 6);
  assert.ok(!/\d|USD|INR|\$/.test(erpFaq.find(item => item.name.includes("cost"))!.acceptedAnswer.text));
  for (const path of ["/", "/services", "/about"]) assert.ok(pages.get(path)!.includes(`href="${paths[0]}"`), `Discovery: ${path}`);
  const homeServices = pages.get("/")!.match(/<section\b[^>]*id="services"[\s\S]*?<\/section>/)?.[0];
  assert.ok(homeServices?.includes(`href="${paths[0]}"`), "Homepage services section");
  assert.ok(sitemap().some(item => item.url === SITE_ORIGIN + paths[0]), "Sitemap entry");
  assert.ok(readFileSync("public/llms.txt", "utf8").includes(SITE_ORIGIN + paths[0]), "llms.txt entry");

  const commerce = pages.get(paths[1])!;
  assert.ok(commerce.includes("<title>Custom E-commerce Development Services | TheBenzzCreations</title>"));
  assert.ok(commerce.includes("<h1>Custom E-commerce Development</h1>"));
  const intro = commerce.match(/<h1>Custom E-commerce Development<\/h1><p>([\s\S]*?)<\/p>/)![1];
  assert.equal(intro.match(/custom \(bespoke\) e-commerce development/g)?.length, 1);
  for (const heading of ["Custom e-commerce vs Shopify or WooCommerce", "Custom checkout and workflow development"]) assert.ok(commerce.includes(`<h2>${heading}</h2>`));
  const commerceFaq = graph(commerce).find(node => node["@type"] === "FAQPage")!.mainEntity!;
  for (const question of ["What is custom ecommerce development?", "When do you need custom development instead of Shopify?", "Can you build custom checkout?", "How long does custom ecommerce development take?"]) {
    assert.ok(commerceFaq.some(item => item.name === question), question);
  }
  for (const slug of ["custom-erp-software-companies-comparison", "custom-erp-development-cost", "choose-erp-implementation-partner", "ecommerce-development-companies-custom-workflows"]) {
    const article = insights.find(article => article.slug === slug)!;
    const isCommerce = slug.startsWith("ecommerce");
    assert.ok(article.sections[0][1].includes(`href="/services/${isCommerce ? "ecommerce-development" : "custom-erp-development"}"`), `Top link: ${slug}`);
    assert.ok(article.sections[0][1].includes(isCommerce ? "Need a custom store built? See our custom e-commerce development service" : "Looking for a team to build it? See our custom ERP development service"));
  }
  for (const [slug, heading] of [["choose-erp-implementation-partner", "How much does ERP consulting cost for a small or midsize company?"], ["custom-software-development-cost", "How much does bespoke software cost?"]]) {
    const section = insights.find(article => article.slug === slug)!.sections.find(([title]) => title === heading)![1];
    assert.ok(section.endsWith('<a href="/contact">Share your requirements for a scoped estimate</a>.</p>'), `Final cost CTA: ${slug}`);
    assert.ok(!/\d|USD|INR|\$/.test(section.replace(/<[^>]*>/g, "")), `No price: ${slug}`);
  }
  const consumer = insights.find(article => article.slug === "software-development-consumer-products")!;
  const answer = consumer.sections[0][1].replace(/<[^>]*>/g, "");
  assert.equal(answer.split(/\s+/).length, 50, "50-word answer");
  const consumerHtml = pages.get(paths[2])!;
  assert.ok(consumerHtml.indexOf("<h2>What is consumer products software?</h2>") < consumerHtml.indexOf("<h2>TL;DR</h2>"), "Definition comes first");
  const consumerFaq = graph(consumerHtml).find(node => node["@type"] === "FAQPage")!.mainEntity!;
  assert.equal(consumerFaq.length, 3);
  assert.deepEqual(consumerFaq.map(item => item.name), consumer.faqs.map(item => item.question));

  const files = execFileSync("git", ["diff", "--name-only"], { encoding: "utf8" }).trim().split(/\r?\n/).filter(Boolean);
  const metadata = paths.map(path => {
    const page = publicPages.find(page => page.path === path)!;
    return `- ${path}\n  - Title: ${page.title}\n  - Meta: ${page.description}`;
  }).join("\n");
  writeFileSync("SEO-UPDATE-2026-12-12.md", `# SEO update - 12 December 2026\n\nRechecked the requested content in the repository. Deployment and Search Console indexing requests have not been submitted by this task. Query priorities came from the supplied brief; no Search Console metrics were fetched.\n\n## Files changed in this pass\n\n${files.map(file => `- ${file}`).join("\n")}\n\n## Titles and meta descriptions\n\n${metadata}\n\n## Request indexing after deployment\n\n${paths.map(path => `- ${SITE_ORIGIN}${path}`).join("\n")}\n\nThe ERP cost guide is included because its service link is part of the requested work. Existing titles and descriptions for the linked blog guides remain unchanged.\n`);
  console.log("PASS: placeholders, metadata, headings, cost CTAs, introduction, FAQs/schema, dates, service links, sitemap, homepage services and llms.txt. Report written.");
}
main().catch(error => { console.error(error); process.exitCode = 1; });

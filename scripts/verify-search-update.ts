import { renderedPages } from './render-pages';
import { publicPages } from '../lib/seo-content';
import { insights } from '../lib/resources';
import { lastContentChange } from '../lib/page-dates';
import { writeFileSync } from 'node:fs';
async function main() {
 const pages = await renderedPages();
 for (const [url, html] of pages) if (/TO CONFIRM/.test(html)) throw new Error(`Placeholder: ${url}`);
 const slugs = ['custom-erp-development','ecommerce-development','software-development-consumer-products','custom-erp-software-companies-comparison','custom-erp-development-cost','ecommerce-development-companies-custom-workflows','choose-erp-implementation-partner','custom-software-development-cost'];
 let report = '# SEO changes — 12 December 2026\n\nImplemented in the repository; deployment and Search Console indexing requests have not been submitted.\n\n## Titles and meta descriptions\n\n';
 for (const slug of slugs) {
  const page = publicPages.find(p => p.path.endsWith('/'+slug))!;
  if(lastContentChange(page.path) !== '2026-12-12') throw new Error(`Date: ${page.path}`);
  report += `- ${page.path}\n  - Title: ${page.title}\n  - Meta: ${page.description}\n`;
 }
 const consumer = insights.find(a=>a.slug==='software-development-consumer-products')!;
 const answer = consumer.sections.find(([h])=>h==='What is consumer products software?')![1].replace(/<[^>]*>/g,'');
 if(answer.split(/\s+/).length!==50) throw new Error('Expected 50-word answer');
 report += '\n## Request indexing after deployment\n\n' + slugs.map(s => '- https://www.thebenzzcreations.com/'+(s==='custom-erp-development'||s==='ecommerce-development'?'services/':'blog/')+s).join('\n');
 report += '\n\n## TO CONFIRM\n\n- Source-code ownership and third-party licence terms for each ERP contract. The page directs readers to agree these before development.\n- Project-specific estimates, timelines and integration feasibility are scoped individually; no unverified values were added.\n';
 writeFileSync('SEO-UPDATE-2026-12-12.md',report);
 console.log('PASS: no rendered placeholders; updated dates; 50-word answer. Metadata report written.');
}
main();


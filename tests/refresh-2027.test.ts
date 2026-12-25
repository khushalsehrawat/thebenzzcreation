import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, readdirSync } from 'node:fs';
import { insights } from '../lib/resources';
import { isPublished, selectPublishedArticles } from '../lib/publication';
import { articleText } from '../lib/editorial-types';
import sitemap from '../app/sitemap';
import { GET as feed } from '../app/feed.xml/route';
import config from '../next.config';

test('year-free migrations use explicit 301s and preserve original publication dates', async () => {
  const redirects = await config.redirects!();
  const before = JSON.parse(readFileSync('docs/editorial-before-2027.json', 'utf8'));
  for (const slug of ['website-development-cost','mobile-app-development-cost']) {
    for (const suffix of ['', '/index.md']) {
      const rule = redirects.find((r: { source: string; destination: string; statusCode?: number })=>r.source===`/blog/${slug}-2026${suffix}`)!;
      assert.equal(rule.destination,`/blog/${slug}${suffix}`);
      assert.equal(rule.statusCode,301);
    }
    const article = insights.find(a=>a.slug===slug)!;
    assert.equal(article.published,before.find((a:{slug:string})=>a.slug===slug+'-2026').published);
    assert.equal(article.updated,slug==='mobile-app-development-cost'?'2026-12-19':'2026-12-14');
    assert.doesNotMatch(article.title+article.h1,/2026/);
  }
  assert.doesNotMatch(JSON.stringify(insights), /\/blog\/(?:website|mobile-app)-development-cost-2026/);
});

test('drafts suppress fallback articles and are absent from discovery', async () => {
  const article=insights[0], draft={...article,draft:true};
  assert.equal(isPublished(draft,'2099-01-01'),false);
  assert.equal(selectPublishedArticles([article],[draft],'2099-01-01').length,0);
  const urls=JSON.stringify(sitemap())+await feed().text()+readFileSync('public/llms.txt','utf8');
  const files=readdirSync('content/drafts').filter(f=>f.endsWith('.md'));
  assert.equal(files.length,4);
  for (const file of files) {
    const raw=readFileSync(`content/drafts/${file}`,'utf8');
    assert.match(raw,/^<!-- Before publishing:/);
    assert.match(raw,/"draft": true/); assert.match(raw,/"noindex": true/);
    assert.ok(!urls.includes(`/blog/${file.slice(0,-3)}`));
  }
});

test('ERP upgrade meets length, FAQ and evidence rules without a duplicate URL', () => {
  const a=insights.find(a=>a.slug==='custom-erp-development-cost')!;
  const count=articleText(a).trim().split(/\s+/).length;
  assert.ok(count>=1800&&count<=2900,count.toString());
  assert.equal(a.faqs.length,8);
  assert.ok(!insights.some(a=>a.slug==='custom-erp-development-cost-india'));
  for(const slug of ['custom-erp-software-companies-comparison','choose-erp-implementation-partner']) {
    assert.match(insights.find(a=>a.slug===slug)!.sections.map(s=>s[1]).join(''),/href="\/blog\/custom-erp-development-cost"/);
  }
});

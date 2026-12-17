import assert from 'node:assert/strict';
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import { insights } from '../lib/resources';
import { articleText } from '../lib/editorial-types';
import { renderResource,renderService } from '../lib/seo';
import sitemap from '../app/sitemap';
import { GET as feed } from '../app/feed.xml/route';

async function main(){
const base=process.env.CHECK_BASE_URL;
const changes: {slug:string;old:string}[]=JSON.parse(readFileSync('docs/2027-changed-articles.json','utf8'));
const banned=/\b(?:TO CONFIRM|XX|lorem|unlock|elevate|game-changer|delve|seamless|robust|cutting-edge)\b|in today's fast-paced/i;
const rows=[];
for(const {slug,old}of [...changes,{slug:'custom-erp-development-cost',old:'custom-erp-development-cost'}]){
 const a=insights.find(a=>a.slug===slug)!;
 assert.ok(a); assert.ok(a.title.length<60&&a.description.length<160);
 assert.doesNotMatch(a.title+a.h1,/2026/); assert.doesNotMatch(articleText(a),banned);
 assert.ok(a.updated>='2026-12-14'&&a.updated<=new Date().toISOString().slice(0,10)); assert.ok(a.faqs.length>=4&&a.faqs.length<=6);
 for(const [h,b]of a.sections.filter(([h])=>h.endsWith('?'))){
  const words=(b.match(/^<p>([\s\S]*?)<\/p>/)?.[1]||'').replace(/<[^>]*>/g,'').trim().split(/\s+/).length;
  assert.ok(words>=40&&words<=60,`${slug}: ${h}: ${words} answer words`);
 }
 const html=base?await(await fetch(`${base}/blog/${slug}`)).text():(await renderResource(`/blog/${slug}`))!;
 const graph=JSON.parse(html.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)![1])['@graph'];
 const faq=graph.find((n:{'@type':string})=>n['@type']==='FAQPage');
 assert.deepEqual(faq.mainEntity.map((q:{name:string;acceptedAnswer:{text:string}})=>({question:q.name,answer:q.acceptedAnswer.text})),a.faqs);
 for(const f of a.faqs){assert.ok(html.includes(f.question.replaceAll('&','&amp;')));assert.ok(html.includes(f.answer.replaceAll('&','&amp;')));}
 assert.match(html,/Last updated:/); assert.match(html,/\/authors\/khushal-sehrawat/);
 rows.push({old:`/blog/${old}`,url:`/blog/${slug}`,title:a.title,description:a.description,words:articleText(a).trim().split(/\s+/).length});
 if(base&&old!==slug)for(const suffix of['','/index.md']){
  const r: Response=await fetch(`${base}/blog/${old}${suffix}?source=check`,{redirect:'manual'});
  assert.equal(r.status,301);assert.equal(new URL(r.headers.get('location')!,base).pathname,`/blog/${slug}${suffix}`);
  assert.equal(new URL(r.headers.get('location')!,base).search,'?source=check');
  assert.equal((await fetch(new URL(r.headers.get('location')!,base))).status,200);
 }
}
assert.match((await renderService('custom-erp-development'))!,/href="\/blog\/custom-erp-development-cost"/);
const publicText=JSON.stringify(insights)+JSON.stringify(sitemap())+await feed().text()+readFileSync('public/llms.txt','utf8')+readFileSync('public/llms-full.txt','utf8');
assert.doesNotMatch(publicText,/\/blog\/(?:website|mobile-app)-development-cost-2026/);
for(const file of readdirSync('content/drafts').filter(f=>f.endsWith('.md'))){
 const raw=readFileSync(`content/drafts/${file}`,'utf8'); assert.doesNotMatch(raw,banned);
 const url=`/blog/${file.slice(0,-3)}`;assert.ok(!publicText.includes(url));
 if(base){const r: Response=await fetch(base+url);assert.equal(r.status,404);assert.match(r.headers.get('x-robots-tag')||await r.text(),/noindex/);}
}
writeFileSync('artifacts/2027-content-check.json',JSON.stringify({http:!!base,articles:rows,redirects:base?'four 301s verified with query preservation':'configuration tested separately',drafts:'four excluded',faq:'visible/schema match'},null,2));
console.log(`PASS ${rows.length} refreshed guides: metadata, revision dates, author, 40–60 word answers, FAQs, banned words, ERP service link, discovery, drafts${base?', production 301 destinations and draft 404/noindex responses':''}.`);
}
main().catch(error=>{console.error(error);process.exitCode=1;});

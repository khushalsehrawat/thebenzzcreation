import assert from "node:assert/strict";
import test from "node:test";
import { agencyGuides, agencyPromptResponses } from "../lib/agency-guides";
import { renderHome, renderResource } from "../lib/seo";
import { articleMarkdown } from "../lib/editorial-markdown";
import { SITE_ORIGIN } from "../lib/seo-content";

test("agency and industry guides are discoverable from FAQ and blog without JavaScript, not the homepage", async () => {
  assert.ok(!(await renderHome()).includes('id="agency-guides-title"'), "homepage must not carry self-ranking agency answers");
  for (const html of [await renderResource("/faq"), await renderResource("/blog")]) {
    assert.ok(html);
    assert.equal((html.match(/id="agency-guides-title"/g) || []).length, 1);
    for (const guide of agencyGuides) assert.ok(html.includes(`href="/blog/${guide.slug}"`), guide.slug);
  }
});

test("all five supplied prompts expose native expandable responses on the FAQ and blog", async () => {
  assert.equal(agencyPromptResponses.length, 5);
  for (const html of [await renderResource("/faq"), await renderResource("/blog")]) {
    assert.ok(html);
    const prompts = [...html.matchAll(/<details\b[^>]*data-agency-prompt[\s\S]*?<\/details>/g)].map(match => match[0]);
    assert.equal(prompts.length, 5);
    for (const [index, item] of agencyPromptResponses.entries()) {
      const prompt = prompts[index];
      assert.ok(prompt.includes(item.question.replaceAll("&", "&amp;")));
      assert.ok(prompt.includes("<summary>"));
      assert.ok(prompt.includes("View response"));
      assert.ok(prompt.includes("Hide response"));
      assert.ok(prompt.includes(`href="${item.path}"`));
      assert.ok(prompt.includes(item.answer.replaceAll("&", "&amp;").replaceAll("'", "&#39;")));
    }
  }
});

test("requested agency questions have visible answers, matching schema and full source pages", async () => {
  const html = (await renderResource("/faq"))!;
  const graph = JSON.parse(html.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)![1])["@graph"];
  const faq = graph.find((node: { "@type": string }) => node["@type"] === "FAQPage");
  const questions = ["best software development companies", "strategic technology consulting", "consumer products industry", "dental industry", "food & beverage industry"];
  for (const phrase of questions) {
    const question = faq.mainEntity.find((node: { name: string }) => node.name.includes(phrase));
    assert.ok(question, phrase);
    assert.ok(question.acceptedAnswer.text.length > 100);
  }
  for (const guide of agencyGuides) {
    const page = (await renderResource(`/blog/${guide.slug}`))!;
    assert.ok(page.includes(guide.h1.replaceAll("&", "&amp;")));
    assert.ok(page.includes('id="direct-answer"'));
    assert.ok(articleMarkdown(guide, SITE_ORIGIN).includes(guide.answer));
  }
});

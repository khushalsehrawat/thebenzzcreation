import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "./seo-content";

// Content Signals (https://contentsignals.org): allow search indexing and AI answers, opt out of model training.
export const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=no";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ["*", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot"].map(userAgent => ({ userAgent, allow: "/", disallow: ["/api/", "/mcp"] })),
    sitemap: SITE_ORIGIN + "/sitemap.xml",
  };
}

export function robotsText() {
  const { rules, sitemap } = robots();
  const groups = (Array.isArray(rules) ? rules : [rules]).map(rule => {
    return [
      ...list(rule.userAgent).map(agent => `User-Agent: ${agent}`),
      `Content-Signal: ${CONTENT_SIGNAL}`,
      ...list(rule.allow).map(path => `Allow: ${path}`),
      ...list(rule.disallow).map(path => `Disallow: ${path}`),
    ].join("\n");
  });
  return `${groups.join("\n\n")}\n\n${list(sitemap).map(url => `Sitemap: ${url}`).join("\n")}\n`;
  function list(value: string | string[] | undefined) { return value === undefined ? [] : Array.isArray(value) ? value : [value]; }
}

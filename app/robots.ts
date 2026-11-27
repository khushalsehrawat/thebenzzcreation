import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/seo-content";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: ["*", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot"].map(userAgent => ({ userAgent, allow: "/", disallow: ["/api/", "/mcp"] })),
    sitemap: SITE_ORIGIN + "/sitemap.xml",
  };
}

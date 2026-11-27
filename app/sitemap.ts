import type { MetadataRoute } from "next";
import { publicPages, SITE_ORIGIN } from "@/lib/seo-content";
import { lastContentChange } from "@/lib/page-dates";
export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.filter(page => page.robots?.index !== false).map(page => ({
    url: SITE_ORIGIN + page.path,
    lastModified: lastContentChange(page.path),
  }));
}

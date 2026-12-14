import type { EditorialArticle } from "./editorial-types";

export function realDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}
export function isPublished(article: Pick<EditorialArticle, "published" | "publishDate" | "draft">, today = new Date().toISOString().slice(0, 10)) {
  const date = article.publishDate || article.published;
  if (!realDate(date)) throw new Error(`Invalid publishDate: ${date}`);
  return article.draft !== true && date <= today;
}

export function selectPublishedArticles(existing: EditorialArticle[], authored: EditorialArticle[], today?: string): EditorialArticle[] {
  // Scheduled Markdown must suppress its legacy version as well as its own route.
  const candidates = [...existing.filter(article => !authored.some(override => override.slug === article.slug)), ...authored];
  for (const article of candidates) if (!realDate(article.updated)) throw new Error(`Missing real modified date: ${article.slug}`);
  const published = candidates.filter(article => isPublished(article, today)).map(article => ({
    ...article, published: article.publishDate || article.published, publishDate: article.publishDate || article.published,
  }));
  const scheduled = candidates.filter(article => !isPublished(article, today)).map(article => article.slug);
  return published.map(article => ({ ...article,
    sections: article.sections.map(([heading, body]) => [heading, stripScheduledLinks(body, scheduled)]),
    related: article.related.filter(slug => published.some(item => item.slug === slug)),
  }));
}

/** Preserve visible link text without publishing dead links to a scheduled article. */
export function stripScheduledLinks(html: string, slugs: string[]) {
  const paths = new Set(slugs.map(slug => `/blog/${slug}`));
  return html.replace(/<a\b[^>]*href="(\/blog\/[^"?#]+)(?:[?#][^"]*)?"[^>]*>([\s\S]*?)<\/a>/g,
    (anchor, href: string, text: string) => paths.has(href) ? text : anchor);
}

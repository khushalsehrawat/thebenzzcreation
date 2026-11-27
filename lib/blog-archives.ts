import type { EditorialArticle } from "./editorial-types";
import { taxonomyItem } from "./blog-taxonomy";
export const PAGE_SIZE = 9;
export const archiveSlug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export function archivesFor(articles: EditorialArticle[]) {
  const categories = [...new Set(articles.map(article => article.category))];
  const tags = [...new Set(articles.flatMap(article => article.tags || [article.service]))];
  return [
    ...categories.map(value => { const taxon = taxonomyItem("category", value); return { path: `/blog/category/${taxon.slug}`, label: taxon.displayName, displayName: taxon.displayName, kind: "category", articles: articles.filter(article => article.category === value) }; }),
    ...tags.map(value => { const taxon = taxonomyItem("tag", value); return { path: `/blog/tag/${taxon.slug}`, label: taxon.displayName, displayName: taxon.displayName, kind: "tag", articles: articles.filter(article => (article.tags || [article.service]).includes(value)) }; }),
    ...Array.from({ length: Math.max(0, Math.ceil(articles.length / PAGE_SIZE) - 1) }, (_, index) => ({ path: `/blog/page/${index + 2}`, label: `Page ${index + 2}`, displayName: `Page ${index + 2}`, kind: "page", articles: articles.slice((index + 1) * PAGE_SIZE, (index + 2) * PAGE_SIZE) })),
  ];
}
export function archiveMetadata(item: ReturnType<typeof archivesFor>[number]) {
  const robots = { index: item.kind === "category" && item.articles.length >= 3, follow: true };
  if (item.kind === "page") {
    const number = item.path.split("/").at(-1)!;
    return { path: item.path, key: "insights", robots,
      title: `Website, App & Software Guides: Page ${number} | Studio Blog`,
      description: `Browse page ${number} of TheBenzzCreations' website, app, software and automation guides. Compare project scope, costs and delivery before planning your next build.` };
  }
  const subject = item.kind === "tag" ? `${item.displayName} Topics` : /Guides$/.test(item.displayName) ? item.displayName : `${item.displayName} Guides`;
  return { path: item.path, key: "insights", robots,
    title: `${subject} | TheBenzzCreations`,
    description: `Read ${item.displayName} ${item.kind === "tag" ? "topics" : "articles"} from TheBenzzCreations. Compare scope, review delivery checklists and plan your next digital business project.` };
}

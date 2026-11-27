import { pageModified } from "../src/lib/site";
import { publishedAuthors } from "./authors";
import { archivesFor } from "./blog-archives";
import { insights } from "./resources";
import { realDate } from "./publication";

export function lastContentChange(path: string): string {
  const article = insights.find(article => path === `/blog/${article.slug}`);
  const author = publishedAuthors().find(author => path === `/authors/${author.slug}`);
  const members = path === "/blog" ? insights : archivesFor(insights).find(archive => archive.path === path)?.articles;
  const value = article?.updated || author?.updated || (members?.length
    ? [...members.map(article => article.updated), "2026-11-27"].sort().at(-1)
    : pageModified[path]);
  if (!realDate(value)) throw new Error(`Missing real last-content-change date: ${path}`);
  return value;
}

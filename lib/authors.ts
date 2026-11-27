import { authors, type Author } from "../src/lib/site";

export function publishedAuthors(): Author[] {
  return authors.filter(author => author.slug && author.name.trim() && author.role.trim() && author.bio.trim() && author.updated);
}
export const findAuthor = (value?: string) => publishedAuthors().find(author => author.slug === value);
const bounded = (text: string, length: number) => text.length > length ? `${text.slice(0, length - 3).trimEnd()}...` : text;
export const authorPages = () => publishedAuthors().map(author => ({
  path: `/authors/${author.slug}`, key: "about",
  title: bounded(`${author.name} | TheBenzzCreations Author`, 60),
  description: bounded(`Read about ${author.name}, ${author.role} at TheBenzzCreations, and explore their published guides on planning and delivering business technology projects.`, 160),
}));

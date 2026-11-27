import { publishedAuthors } from "@/lib/authors";
import { renderAuthor } from "@/lib/seo";
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return publishedAuthors().map(author => ({ slug: author.slug }));
}
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const html = await renderAuthor(slug);
  return new Response(html || "Not found", { status: html ? 200 : 404,
    headers: { "Content-Type": "text/html; charset=utf-8", ...(!html ? { "X-Robots-Tag": "noindex" } : {}) } });
}

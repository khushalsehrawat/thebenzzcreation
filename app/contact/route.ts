import { renderInformation } from "@/lib/seo";
export async function GET() {
  return new Response(await renderInformation("/contact"), { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

export { POST } from "../api/enquiry/route";

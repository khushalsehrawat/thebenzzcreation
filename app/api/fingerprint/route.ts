import { FingerprintServerApiClient, Region } from "@fingerprint/node-sdk";
import { isAllowedEnquiryOrigin } from "@/lib/enquiry";

export const runtime = "nodejs";
const headers = { "Cache-Control": "no-store" };
const REGIONS: Record<string, Region> = { us: Region.Global, eu: Region.EU, ap: Region.AP };

export async function POST(request: Request) {
  const allowed = isAllowedEnquiryOrigin(
    request.headers.get("origin"),
    request.url,
    process.env.NEXT_PUBLIC_SITE_URL,
    request.headers.get("host"),
  );
  if (!allowed) return Response.json({ verified: false }, { status: 403, headers });

  const body = await request.json().catch(() => null);
  const eventId: unknown = body?.event_id;
  if (typeof eventId !== "string" || !/^[\w.-]{1,64}$/.test(eventId))
    return Response.json({ verified: false }, { status: 400, headers });

  const apiKey = process.env.FINGERPRINT_SECRET_API_KEY;
  if (!apiKey) return Response.json({ verified: false }, { status: 503, headers });

  try {
    const client = new FingerprintServerApiClient({
      apiKey,
      region: REGIONS[process.env.FINGERPRINT_REGION ?? "us"] ?? Region.Global,
    });
    const event = await client.getEvent(eventId);
    // First-run check only: the full event holds personal data, so keep it out of production logs.
    if (process.env.NODE_ENV !== "production") console.log("Fingerprint event:", JSON.stringify(event, null, 2));
    return Response.json({ verified: "identification" in event && Boolean(event.identification?.visitor_id) }, { headers });
  } catch {
    console.warn("Fingerprint event lookup failed.");
    return Response.json({ verified: false }, { status: 502, headers });
  }
}

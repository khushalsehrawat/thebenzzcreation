export type Author = { slug: string; name: string; role: string; bio: string; experience?: string; linkedin?: string; sameAs: string[]; updated: string };
export type CaseStudy = {
  screenshots?: { src: string; alt: string; width: number; height: number; caption?: string }[];
  clientQuote?: { text: string; name: string; role?: string; sourceUrl?: string };
  outcomes?: string[];
  metrics?: { label: string; value: string; context: string; sourceUrl?: string }[];
  /** Owner-confirmed technologies only. */
  stack?: string[];
  /** Owner-confirmed delivery period, e.g. "March–August 2026". */
  timeline?: string;
};

export const founderBio = "Khushal Sehrawat founded TheBenzzCreations and leads design and engineering on every project, from the first discovery call to deployment. Khushal works across React, Next.js, React Native, Node.js and Java / Spring Boot, and built the website, app and business software for INOX Decor, the NSAR Workshop 2026 website, SwiftPDF and the therapist website in the studio portfolio.";
// Every published guide is credited to the founder (see lib/resources.ts).
// TODO: Add Khushal's personal LinkedIn URL to `linkedin` once confirmed.
export const authors: Author[] = [{
  slug: "khushal-sehrawat",
  name: "Khushal Sehrawat",
  role: "Founder & Lead Developer",
  bio: founderBio,
  experience: "Writes the studio's planning guides from what comes up in real client projects: scoping, platform choices, budgets, releases and support.",
  linkedin: "",
  sameAs: ["https://khushalsehrawat.github.io/", "https://github.com/khushalsehrawat"],
  updated: "2026-11-29",
}];
// TODO: Supply an actual AI pilot/demo and its observed result, with permission to publish.
export const aiDeliveryEvidence: null | { title: string; url: string; scope: string; humanReview: string; result: string } = null;
// TODO: Add approved screenshots, attributable quotes and evidenced outcomes/metrics.
export const caseStudies: Record<string, CaseStudy> = {
  // TODO: Fill INOX stack, timeline, an approved client quote and any outcome INOX agrees to share.
  inox: {}, "nsar-workshop": {}, swiftpdf: {}, "therapist-website": {},
};
// Real content-revision ledger. Update only when the page/shared visible content changes.
// 27 November: archive policy/labels, visible service H1, navigation and footer corrections.
export const pageModified: Record<string, string> = {
  "/": "2026-12-12", "/services": "2026-12-12", "/services/custom-erp-development": "2026-12-12", "/work": "2026-11-29",
  "/privacy": "2026-11-29", "/about": "2026-12-12", "/contact": "2026-11-29",
  "/pricing": "2026-11-29", "/terms": "2026-11-29", "/faq": "2026-11-29",
  "/global-services": "2026-11-29",
  "/services/website-development": "2026-12-08", "/services/mobile-app-development": "2026-12-08",
  "/services/custom-software-development": "2026-12-08", "/services/ai-integration-automation": "2026-12-08",
  "/services/ecommerce-development": "2026-12-12", "/services/ui-ux-design": "2026-12-08",
  "/services/brand-identity": "2026-12-08",
  "/services/digital-marketing": "2026-12-08",
  "/work/inox": "2026-11-29", "/work/nsar-workshop": "2026-11-29",
  "/work/swiftpdf": "2026-11-29", "/work/therapist-website": "2026-11-29",
};
// TODO: Supply a real domain email; Gmail remains the fallback until then.
const domainEmail = "";
const fallbackEmail = "thebenzzcreations@gmail.com";

/** Single source for public identity and owner-supplied trust information. */
export const site = {
  name: "TheBenzzCreations",
  url: "https://www.thebenzzcreations.com",
  googleTagId: "G-Q9JRF078F9",
  logo: { path: "/brand-mark.png", width: 512, height: 512 },
  domainEmail,
  fallbackEmail,
  email: domainEmail || fallbackEmail,
  telephone: "+919899788325",
  location: "New Delhi, India",
  sameAs: ["https://www.linkedin.com/company/thebenzzcreations", "https://www.instagram.com/thebenzzcreations/", "https://clutch.co/profile/thebenzzcreations", "https://hashnode.com/@thebenzzcreations", "https://dev.to/thebenzzcreations"],
  socialLinks: [{ label: "LinkedIn", url: "https://www.linkedin.com/company/thebenzzcreations" }, { label: "Instagram", url: "https://www.instagram.com/thebenzzcreations/" }, { label: "Clutch", url: "https://clutch.co/profile/thebenzzcreations" }],
  // TODO: Supply the actual street address and postal code; never invent an office.
  address: { "@type": "PostalAddress", streetAddress: "", addressLocality: "New Delhi", addressRegion: "Delhi", postalCode: "", addressCountry: "IN" },
  founder: { name: "Khushal Sehrawat", role: "Founder & Lead Developer", biography: founderBio, url: "/authors/khushal-sehrawat" } as null | { name: string; role: string; biography: string; url?: string; image?: string; linkedin?: string },
  /** Shown as "From ₹… / $…" on the homepage and /pricing once filled in. Empty values show "Custom quote". */
  packagePricing: {
    "Essential Presence": { inr: "", usd: "" },
    "Signature Digital Experience": { inr: "", usd: "" },
    "Custom Product Engineering": { inr: "", usd: "" },
    "Ongoing Partnership": { inr: "", usd: "" },
  } as Record<string, { inr: string; usd: string }>,
  /** Reply time promised next to the enquiry form. */
  replyTime: "We reply within one working day.",
  bookingUrl: null as string | null,
  markets: ["India", "United States", "United Kingdom", "United Arab Emirates", "Canada"],
  servedCities: ["Dubai"],
  knowsAbout: ["Website development", "Custom software development", "Mobile app development", "AI integration and workflow automation", "UI/UX design", "Brand identity"],
  updated: "2026-11-21",
};

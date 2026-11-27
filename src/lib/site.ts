export type Author = { slug: string; name: string; role: string; bio: string; experience?: string; linkedin?: string; sameAs: string[]; updated: string };
export type CaseStudy = {
  screenshots?: { src: string; alt: string; width: number; height: number; caption?: string }[];
  clientQuote?: { text: string; name: string; role?: string; sourceUrl?: string };
  outcomes?: string[];
  metrics?: { label: string; value: string; context: string; sourceUrl?: string }[];
};
// TODO: Add consenting authors' real names, roles, bios, LinkedIn/sameAs and revision dates.
// Leave empty until verified. Assign an author's slug to a post's `author` field.
export const authors: Author[] = [];
// TODO: Supply an actual AI pilot/demo and its observed result, with permission to publish.
export const aiDeliveryEvidence: null | { title: string; url: string; scope: string; humanReview: string; result: string } = null;
// TODO: Add approved screenshots, attributable quotes and evidenced outcomes/metrics.
export const caseStudies: Record<string, CaseStudy> = {
  inox: {}, "nsar-workshop": {}, swiftpdf: {}, "therapist-website": {},
};
// Real content-revision ledger. Update only when the page/shared visible content changes.
// 27 November: archive policy/labels, visible service H1, navigation and footer corrections.
export const pageModified: Record<string, string> = {
  "/": "2026-11-27", "/services": "2026-11-27", "/work": "2026-11-27",
  "/privacy": "2026-11-27", "/about": "2026-11-27", "/contact": "2026-11-27",
  "/pricing": "2026-11-27", "/terms": "2026-11-27", "/faq": "2026-11-27",
  "/global-services": "2026-11-27",
  "/services/website-development": "2026-11-27", "/services/mobile-app-development": "2026-11-27",
  "/services/custom-software-development": "2026-11-27", "/services/ai-integration-automation": "2026-11-27",
  "/services/ecommerce-development": "2026-11-27", "/services/ui-ux-design": "2026-11-27",
  "/services/brand-identity": "2026-11-27",
  "/services/digital-marketing": "2026-11-27",
  "/work/inox": "2026-11-27", "/work/nsar-workshop": "2026-11-27",
  "/work/swiftpdf": "2026-11-27", "/work/therapist-website": "2026-11-27",
};
// TODO: Supply a real domain email; Gmail remains the fallback until then.
const domainEmail = "";
const fallbackEmail = "thebenzzcreationsofficial@gmail.com";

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
  sameAs: ["https://www.instagram.com/thebenzzcreations/"],
  // TODO: Add real LinkedIn/GitHub URLs here and to sameAs when verified.
  socialLinks: [{ label: "Instagram", url: "https://www.instagram.com/thebenzzcreations/" }],
  // TODO: Supply the actual street address and postal code; never invent an office.
  address: { "@type": "PostalAddress", streetAddress: "", addressLocality: "New Delhi", addressRegion: "Delhi", postalCode: "", addressCountry: "IN" },
  founder: null as null | { name: string; role: string; biography: string; image?: string },
  bookingUrl: null as string | null,
  markets: ["India", "United States", "United Kingdom", "United Arab Emirates", "Canada"],
  servedCities: ["Dubai"],
  knowsAbout: ["Website development", "Custom software development", "Mobile app development", "AI integration and workflow automation", "UI/UX design", "Brand identity"],
  updated: "2026-11-21",
};

export type Taxon = { value: string; slug: string; displayName: string };
// Slugs preserve existing URLs. Display names are editorial labels, never derived from URL casing.
export const categories: Taxon[] = [
  { value: "Business Software", slug: "business-software", displayName: "Business Software" },
  { value: "Startup Technology", slug: "startup-technology", displayName: "Startup Technology" },
  { value: "Mobile Applications", slug: "mobile-applications", displayName: "Mobile Applications" },
  { value: "E-Commerce", slug: "e-commerce", displayName: "E-commerce" },
  { value: "AI & Automation", slug: "ai-automation", displayName: "AI & Automation" },
  { value: "ERP Planning", slug: "erp-planning", displayName: "ERP Planning" },
  { value: "UI/UX Design", slug: "ui-ux-design", displayName: "UI/UX Design" },
  { value: "Development Guides", slug: "development-guides", displayName: "Development Guides" },
  { value: "Website Development", slug: "website-development", displayName: "Website Development" },
  { value: "Website Costs", slug: "website-costs", displayName: "Website Costs" },
  { value: "Technology Comparisons", slug: "technology-comparisons", displayName: "Technology Comparisons" },
];
export const tags: Taxon[] = [
  { value: "custom-software-development", slug: "custom-software-development", displayName: "Custom Software Development" },
  { value: "digital-marketing", slug: "digital-marketing", displayName: "Digital Marketing" },
  { value: "mobile-app-development", slug: "mobile-app-development", displayName: "Mobile App Development" },
  { value: "ecommerce-development", slug: "ecommerce-development", displayName: "E-commerce Development" },
  { value: "ai-integration-automation", slug: "ai-integration-automation", displayName: "AI Integration & Automation" },
  { value: "ui-ux-design", slug: "ui-ux-design", displayName: "UI/UX Design" },
  { value: "website-development", slug: "website-development", displayName: "Website Development" },
  { value: "business-software", slug: "business-software", displayName: "Business Software" },
  { value: "planning", slug: "planning", displayName: "Planning" },
  { value: "payments", slug: "payments", displayName: "Payments" },
  { value: "process", slug: "process", displayName: "Process" },
  { value: "international", slug: "international", displayName: "International Delivery" },
  { value: "platforms", slug: "platforms", displayName: "Platforms" },
  { value: "seo", slug: "seo", displayName: "SEO" },
  { value: "pricing", slug: "pricing", displayName: "Pricing" },
  { value: "maintenance", slug: "maintenance", displayName: "Maintenance" },
  { value: "operations", slug: "operations", displayName: "Operations" },
];
export function taxonomyItem(kind: "category" | "tag", value: string): Taxon {
  const item = (kind === "category" ? categories : tags).find(item => item.value === value);
  if (!item) throw new Error(`Add a displayName and stable slug for ${kind}: ${value}`);
  return item;
}

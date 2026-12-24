import type { EditorialArticle } from "./editorial-types";

type Target = "ui-ux" | "consumer" | "erp";
const targets: Record<Target, string> = {
  "ui-ux": "/blog/ui-ux-design-agencies-apps-ecommerce",
  consumer: "/blog/software-development-consumer-products",
  erp: "/blog/custom-erp-software-companies-comparison",
};
const link = (target: Target, anchor: string) => `<a href="${targets[target]}">${anchor}</a>`;

/** Contextual links from related guides. Each sentence is appended to the end of the named section. */
const additions: Record<string, { section: string; html: string }[]> = {
  "mobile-app-development-companies-worldwide": [{ section: "2. Design for your actual international audience", html: `Interface decisions affect adoption as much as engineering does, so ask each company how it researches users and tests accessibility. Our guide to ${link("ui-ux", "UI/UX design agencies for apps and ecommerce")} lists the evidence worth requesting.` }],
  "app-development-agencies-design-engineering-support": [{ section: "2. Check how design and engineering work together", html: `If design is bought from a separate studio, use the checklist for ${link("ui-ux", "choosing a UX design agency for apps and online stores")} to judge research quality and developer handover.` }],
  "ecommerce-development-companies-custom-workflows": [{ section: "1. Specify the workflow beyond add to cart", html: `Product pages and checkout deserve the same scrutiny as the back-office workflow. See how to compare ${link("ui-ux", "UI/UX agencies for apps and e-commerce")} before design work begins.` }],
  "shopify-vs-woocommerce-vs-custom-ecommerce": [{ section: "Customization and ownership", html: `Whichever platform you choose, the storefront experience still needs deliberate design. Compare ${link("ui-ux", "UI/UX design agencies for apps and ecommerce")} against the same brief before committing.` }],
  "choose-software-development-agency": [{ section: "Compare proposals before comparing totals", html: `Brands that sell physical goods add requirements such as specifications, suppliers and quality records. Our guide to ${link("consumer", "software development for consumer products")} explains how to brief them.` }],
  "food-beverage-software-development-guide": [{ section: "Keep traceability and regulated claims explicit", html: `Food and drink sit within the wider consumer goods space. The guide to ${link("consumer", "software development for consumer goods brands")} compares PLM, ERP and PIM tools for product data, inventory and quality.` }],
  "custom-software-development-cost": [
    { section: "1. Define what the first release must do", html: `Product-led businesses can start from the records they manage, such as specifications, suppliers and stock. See ${link("consumer", "consumer products software development")} for how those shape a brief.` },
    { section: "5. Compare operating cost and alternatives", html: `If the scope is an ERP, compare suppliers using our guide to ${link("erp", "custom ERP software companies")} alongside this budget.` },
  ],
  "custom-software-vs-off-the-shelf": [
    { section: "Consider custom work when constraints are structural", html: `Consumer brands managing product data across suppliers and channels are one example; see ${link("consumer", "software development for consumer products")} for the tools involved.` },
    { section: "Check exit and migration before committing", html: `When the decision is about replacing an ERP, our comparison of ${link("erp", "custom ERP software companies")} shows what to ask each supplier.` },
  ],
  "custom-erp-development-cost": [{ section: "Engagement models and scope control", html: `Once the budget shape is clear, compare suppliers using our guide to ${link("erp", "custom ERP software companies")}.` }],
  "choose-erp-implementation-partner": [{ section: "1. Verify industry and platform experience", html: `To build the longlist first, start with the comparison of ${link("erp", "custom ERP software providers")} and then test each against these criteria.` }],
};

export function contextualLinks(article: EditorialArticle): EditorialArticle {
  const items = additions[article.slug];
  if (!items) return article;
  const sections: [string, string][] = article.sections.map(([heading, body]) => {
    const extra = items.filter(item => item.section === heading).map(item => `<p>${item.html}</p>`).join("");
    return [heading, body + extra];
  });
  if (!items.every(item => article.sections.some(([heading]) => heading === item.section))) throw new Error(`Contextual link section missing in ${article.slug}`);
  return { ...article, sections, updated: article.updated > "2026-12-24" ? article.updated : "2026-12-24" };
}

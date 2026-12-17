import type { EditorialArticle } from "./editorial-types";

const erpGuides = ["custom-erp-software-companies-comparison", "custom-erp-development-cost", "choose-erp-implementation-partner"];
export function searchContentUpdate(article: EditorialArticle): EditorialArticle {
  const erp = erpGuides.includes(article.slug);
  const commerce = article.slug === "ecommerce-development-companies-custom-workflows";
  const consumer = article.slug === "software-development-consumer-products";
  if (!erp && !commerce && !consumer && article.slug !== "custom-software-development-cost") return article;
  const sections: [string, string][] = [...article.sections];
  if (erp || commerce) sections.unshift(["Explore the development service", erp
    ? '<p><strong><a href="/services/custom-erp-development">Looking for a team to build it? See our custom ERP development service</a></strong></p>'
    : '<p><strong><a href="/services/ecommerce-development">Need a custom store built? See our custom e-commerce development service</a></strong></p>']);
  if (erp && article.slug !== "custom-erp-development-cost") sections.push(["Budget the same ERP scope", '<p>Use the <a href="/blog/custom-erp-development-cost">custom ERP development cost guide for India and 2027 planning</a> to compare modules, migration, integrations and three-year operating responsibilities.</p>']);
  if (!consumer) return { ...article, updated: article.updated > (erp ? "2026-12-14" : "2026-12-12") ? article.updated : (erp ? "2026-12-14" : "2026-12-12"), sections };
  const answer = "Consumer products software helps brands manage product information, specifications, suppliers, inventory, sales and quality across a product's lifecycle. It connects teams and channels through shared records and workflows. Depending on the business, it can include product lifecycle management, enterprise resource planning, product information management, quality systems and direct commerce tools.";
  sections.unshift(
    ["What is consumer products software?", `<p>${answer}</p>`],
    ["Key features of consumer products software", '<ul><li>PLM and product data: versions, SKUs and lifecycle records.</li><li>Formulation or specs: approved ingredients, materials and specifications.</li><li>Supplier &amp; compliance docs: controlled documents and review ownership.</li><li>Inventory &amp; demand planning: stock visibility and replenishment inputs.</li><li>Retail/channel sales: orders and product data across channels.</li><li>Quality tracking: inspections, defects and corrective actions.</li><li>Reporting: agreed operational measures and exception views.</li></ul>'],
    ["Types of consumer goods software", '<ul><li>PLM: manages product development, specifications and revisions.</li><li>ERP: connects purchasing, stock, finance and operations.</li><li>PIM: maintains product information for sales channels.</li><li>QMS: records quality processes, inspections and corrective actions.</li><li>DTC e-commerce: supports direct customer ordering and fulfilment.</li></ul><p>For gaps between existing tools, explore <a href="/services/custom-software-development">custom software development</a>.</p>'],
  );
  return { ...article, title: "Consumer Products Software: Features, Types & How to Choose", description: "Explore consumer products software features, PLM, ERP, PIM, QMS and DTC tools, and how to choose software for product data, inventory, sales and quality.", updated: "2026-12-17", h1: "Consumer products software: features, types and how to choose", answer, sections, faqs: [
    { question: "What features should consumer products software include?", answer: "Prioritise product data, specifications, supplier documents, inventory planning, channel sales, quality tracking and reporting according to your workflows. Define who owns each record before choosing a system." },
    { question: "How do you choose between PLM, ERP and PIM?", answer: "Use PLM for development and specifications, ERP for connected operations and finance, and PIM for channel-ready product information. Map the main workflow gap and integration needs before selecting a tool." },
    { question: "When does a consumer brand need custom software?", answer: "Consider custom software when existing tools cannot support an essential workflow or integration. Compare configuration and focused integrations first, then scope development, data migration and ongoing maintenance." },
  ] };
}

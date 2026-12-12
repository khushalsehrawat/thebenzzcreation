const table = (headers: string[], rows: string[][]) => `<div class="table-scroll"><table><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

export function serviceSections(slug: string) {
  if (slug === "custom-erp-development") return `<section class="wrap seo-content">
<h2>What is bespoke ERP software?</h2><p>Bespoke ERP software is a system designed around your business processes. It connects departments through shared data, permissions and approvals, so teams can work from agreed records instead of maintaining disconnected spreadsheets.</p>
<h2>Custom ERP vs off-the-shelf ERP</h2>${table(["Consideration", "Custom ERP", "Off-the-shelf ERP"], [
["Fit to processes", "Designed around agreed workflows", "Configure existing workflows; extensions may be needed"],
["Licence costs", "Development, hosting, support and any third-party licences", "Subscription or licence fees plus implementation and extensions"],
["Ownership", "Code and handover terms agreed in the contract", "Vendor owns the platform; data and export terms vary"],
["Time to launch", "Requires discovery and development; can launch in phases", "Can launch sooner when standard features fit"],
["Flexibility", "Changes scoped against your codebase and architecture", "Bounded by platform configuration and extension options"],
])}<h2>Modules we can build</h2><ul><li>Inventory: stock records, movements and locations</li><li>Purchasing: supplier records, purchase orders and approvals</li><li>Sales &amp; invoicing: quotations, orders and invoice workflows</li><li>Finance &amp; GST: agreed accounting data, tax fields and reports subject to your accountant's review</li><li>HR &amp; payroll: employee records, attendance and approved payroll rules</li><li>Manufacturing: bills of materials, production orders and work tracking</li><li>Reporting dashboards: role-based operational views</li><li>Integrations: scoped connections to existing business tools</li></ul>
<h2>How a custom ERP project runs</h2><ol><li>Discover: map processes, data owners and priorities.</li><li>Design: review screens, roles and acceptance criteria.</li><li>Build in phases: deliver and review complete workflows.</li><li>Migrate data: rehearse imports and reconcile records.</li><li>Train: walk staff through their daily tasks.</li><li>Support: agree monitoring, maintenance and future changes.</li></ol>
<h2>Is custom ERP right for you?</h2><h3>Good fit</h3><p>Your workflows have important gaps in existing tools, and your team can own requirements, reviews and ongoing operation.</p><h3>Not a fit</h3><p>A standard package already meets your needs, you need an immediate launch, or you cannot allocate time for discovery, data preparation and maintenance.</p><p><a href="/contact">Share your requirements for a scoped estimate</a>.</p></section>`;
  if (slug === "ecommerce-development") return `<section class="wrap seo-content"><h2>Custom e-commerce vs Shopify or WooCommerce</h2>${table(["Consideration", "Custom e-commerce", "Shopify or WooCommerce"], [
["Workflow fit", "Built for agreed business rules", "Start with platform features and extensions"],
["Checkout", "Scope the journey within payment-provider requirements", "Options depend on platform, plan and supported extensions"],
["Launch and upkeep", "Development and ongoing engineering required", "Can launch sooner when existing features fit; platform and extension upkeep still apply"],
])}<h2>Custom checkout and workflow development</h2><p>Our custom e-commerce developers can scope account-specific ordering, approval steps, delivery rules, payment states and fulfilment integrations. Bespoke e-commerce development starts with the complete order lifecycle, including failed payments, refunds and stock reconciliation. Provider APIs, merchant eligibility and platform restrictions are checked before committing to a checkout design.</p></section>`;
  return "";
}

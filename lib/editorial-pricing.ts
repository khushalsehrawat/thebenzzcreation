import type { EditorialArticle } from "./editorial-types";

/** Preserve authored estimates and release advice; never replace sections by currency matches. */
export function approvedPricingContent(article: EditorialArticle): EditorialArticle {
  if (!["mobile-app-development-cost-2026", "custom-erp-development-cost", "custom-software-development-cost"].includes(article.slug)) return article;
  const note = `<p><strong>Planning assumptions, 27 November 2026:</strong> All development amounts below are illustrative USD calculations, not researched market averages, studio rates or offers. Hours and blended rates are hypothetical inputs, not delivery commitments. They exclude taxes, provider subscriptions, hosting and ongoing support unless stated. Replace them with a supplier's work breakdown. For GBP, CAD, AED or INR budgeting, record the conversion source, date, tax and payment fees separately; no exchange rate is assumed here.</p>`;
  return {
    ...article, updated: article.updated > "2026-11-27" ? article.updated : "2026-11-27",
    sections: article.sections.map(([heading, body]) => [heading,
      /Illustrative.*(?:scope|effort)/i.test(heading) ? note + body : body]),
  };
}

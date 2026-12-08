/**
 * Owner-edited trust values shown on each /services/* page.
 *
 * TYPICAL STARTING BUDGET: replace "TO-CONFIRM" with a real, owner-approved figure
 * (for example "From INR 50,000 / USD 1,000"). While a value is still "TO-CONFIRM"
 * the budget line is NOT rendered, so a placeholder never reaches the live site.
 */
export const TO_CONFIRM = "TO-CONFIRM";

export const serviceStartingBudget: Record<string, string> = {
  "website-development": TO_CONFIRM,
  "mobile-app-development": TO_CONFIRM,
  "custom-software-development": TO_CONFIRM,
  "ai-integration-automation": TO_CONFIRM,
  "ecommerce-development": TO_CONFIRM,
  "ui-ux-design": TO_CONFIRM,
  "brand-identity": TO_CONFIRM,
  "digital-marketing": TO_CONFIRM,
};

/**
 * Most relevant published /work page per service. INOX is the only project whose
 * scope covers website, app and software; the other three are website/interface work.
 * Entries marked TO-CONFIRM are the closest published match, not a project in that
 * exact service: swap them when a more relevant case study is published.
 */
export const relatedCaseStudy: Record<string, string> = {
  "website-development": "inox",
  "mobile-app-development": "inox",
  "custom-software-development": "inox",
  "ai-integration-automation": "inox", // TO-CONFIRM: no AI project published yet
  "ecommerce-development": "inox", // TO-CONFIRM: INOX is a product catalogue + enquiry site, not checkout
  "ui-ux-design": "nsar-workshop",
  "brand-identity": "nsar-workshop", // TO-CONFIRM: no client brand-identity project published yet
  "digital-marketing": "nsar-workshop", // TO-CONFIRM: no marketing engagement published yet
};

export const hasConfirmedValue = (value?: string) => Boolean(value && value.trim() && value !== TO_CONFIRM);

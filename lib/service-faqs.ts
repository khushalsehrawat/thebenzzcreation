export const serviceFaqs: Record<string, [string, string][]> = {
  "website-development": [
    ["Who will edit website content after launch?", "Define the editor roles and publishing workflow before selecting a CMS. Handover should include an ordinary content update using the agreed editing tools."],
    ["How are existing website URLs preserved?", "Inventory useful URLs before development. Map changed paths to relevant destinations and test permanent redirects, internal links and sitemap coverage before release."],
    ["Can a website connect to a CRM or booking tool?", "Confirm the provider plan, API access and authentication first. Scope validation, retries and failed delivery alongside the visible enquiry or booking journey."],
    ["What should website maintenance cover?", "Agree dependency updates, backup recovery, uptime monitoring and content responsibilities. New features and third-party subscriptions need separate terms."],
  ],
  "mobile-app-development": [
    ["How are app-store accounts and signing keys handled?", "The business should control its publishing identity and grant appropriate access. Specify signing, renewal and release responsibilities before submission."],
    ["What happens when a mobile device goes offline?", "Decide whether the app shows cached records or queues writes. Test interrupted work, reconnecting and conflicting changes against explicit acceptance rules."],
    ["Which phones and OS versions are tested?", "Agree a supported device and OS matrix using the intended audience. Shared code still needs platform-specific checks for permissions, notifications and device features."],
    ["How do backend changes affect older app versions?", "Keep APIs compatible with installed versions during rollout. Plan feature switches, staged exposure and monitoring because customers may not update immediately."],
  ],
  "custom-software-development": [
    ["How are user roles and approvals specified?", "List which role can view and change each record. Include denied actions and approval transitions in acceptance tests rather than relying on hidden interface controls."],
    ["How do you validate a data migration?", "Rehearse an import with representative records. Reconcile counts, identifiers and business totals, then obtain the data owner's acceptance before cutover."],
    ["Can we keep our accounting or CRM platform?", "Often a focused portal or integration can work alongside it. Confirm supported API operations, record ownership and retry behavior before choosing a replacement."],
    ["What does software handover include?", "Agree repository access, environment configuration, operating notes, backup recovery and ownership of support. Document known limitations and the process for future changes."],
  ],
  "ai-integration-automation": [
    ["How is an AI workflow evaluated before release?", "Create representative inputs and expected outcomes, including ambiguous and adversarial cases. Review errors, correction effort and provider cost before approving a wider rollout."],
    ["Which actions require human approval?", "Define consequential writes, external messages and financial decisions as approval boundaries. Show the proposed action and supporting source before an authorized person accepts it."],
    ["What happens if the model or provider fails?", "Use timeouts, a review queue and a manual fallback. Preserve the original record and do not silently invent an answer or retry an external action without duplicate checks."],
    ["Can sensitive records be sent to an AI provider?", "Only after agreeing access permissions, necessary fields, retention and provider processing terms. Minimize inputs and test retrieval permissions separately from answer quality."],
  ],
  "ecommerce-development": [
    ["What is custom ecommerce development?", "Custom ecommerce development builds store features and business workflows around your requirements, including catalogue, checkout, order handling and integrations beyond a standard configuration."],
    ["When do you need custom development instead of Shopify?", "Consider custom development when essential pricing, ordering, permissions or integration rules cannot be supported adequately by Shopify configuration and available extensions. Compare implementation and maintenance responsibilities before choosing."],
    ["Can you build custom checkout?", "We can scope a custom checkout after reviewing the payment provider, merchant account, platform restrictions and required ordering rules. Testing includes payment failures, duplicate events and order reconciliation."],
    ["How long does custom ecommerce development take?", "The schedule depends on catalogue complexity, checkout rules, integrations, migration and content readiness. Discovery establishes milestones and a realistic first release rather than a fixed timeline without requirements."],
    ["Who confirms that an order has been paid?", "Use a verified server-side payment event as the authority. Handle duplicate and delayed callbacks without creating duplicate orders or relying on a browser success page."],
    ["Can customers pay in a different currency?", "Separate displayed prices, accepted payment currency and settlement. Merchant eligibility and regional methods depend on the selected provider and business account."],
    ["How are refunds and partial fulfilment handled?", "Document the complete order lifecycle, including failed payments, partial shipments, cancellations and refunds. Test stock and accounting updates for each transition."],
    ["How is product data prepared for migration?", "Review SKUs, variants, images and stock ownership before import. Test a small representative catalogue and reconcile records before moving the full store."],
  ],
  "ui-ux-design": [
    ["Does UI/UX design include usability research?", "Research is a scoped deliverable. Agree the participants, tasks, consent process and how observations will inform design decisions before recruiting anyone."],
    ["What does a clickable prototype establish?", "It supports review of navigation and interactions. It does not demonstrate production performance, backend correctness or improved conversion without appropriate testing."],
    ["How is accessibility addressed in design?", "Review contrast, text sizing, focus order, labels and error states. Annotate expected keyboard and screen-reader behavior so it can be checked during implementation."],
    ["What do developers receive at design handover?", "Agree component states, responsive rules, assets and interaction notes. Review difficult states together and verify that implementation matches the approved journey."],
  ],
  "digital-marketing": [
    ["Can technical SEO guarantee rankings?", "No. Crawlable pages and accurate metadata support discovery, but rankings depend on broader signals and competition. Evaluate changes with actual query and conversion data."],
    ["How are search and enquiry results measured?", "Agree meaningful events and establish a baseline. Use verified console and analytics access, and keep contact details and message contents out of analytics payloads."],
    ["Should every location have a separate landing page?", "Only when the page provides useful, accurate local information. Do not invent offices or produce near-duplicate pages that merely swap country names."],
    ["What is checked before an SEO migration?", "Record important URLs and traffic sources, map redirects, and verify canonicals, robots and sitemap coverage. Review indexing and unexpected exclusions after release."],
  ],
};

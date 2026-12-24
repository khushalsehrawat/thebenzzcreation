import { searchContentUpdate } from "./search-content-update";
import { contextualLinks } from "./contextual-links";
import { selectPublishedArticles } from "./publication";
import { blogPublicationDates } from "./blog-publication-dates";
import { approvedPricingContent } from "./editorial-pricing";
import { agencyFaqs, agencyGuides } from "./agency-guides";
import { archivesFor, archiveMetadata } from "./blog-archives";
import { loadArticles } from "./content-loader";
import { flagshipArticles } from "./editorial";
import { buyingGuides } from "./editorial-buying-guides";
import { fastDeliveryGuide } from "./fast-delivery-guide";
import type { EditorialArticle } from "./editorial-types";

// Editorial dates describe this revision, never a build or request timestamp.
export const RESOURCE_DATE = "2026-11-18";
// Brand aliases only: unrelated businesses and service keywords are not alternate names.
export const BRAND_ALTERNATE_NAMES = [
  "The Benzz Creations",
  "TheBenzz Creations",
  "Benzz Creations",
  "BenzzCreations",
  "TheBenzzCreation",
  "The Benzz Creation",
  "TheBenzz",
  "Ben Creation",
  "Ben Creations",
  "Be Creation",
  "Be Creations",
  "B Creations",
  "B Creation",
  "benzzcreations",
  "benzzcreation",
  "benzz creation",
  "benzz creations",
  "the benzzcreations",
  "the benzzcreation",
  "the benzz creations",
  "the benzz creation",
  "the benz creation",
  "the benz creations",
  "the benzzcreator",
  "BenzzCreation",
  "Benz Creation",
  "Benz Creations",
  "The Benz Creations",
  "TheBenzCreation",
  "TheBenzCreations",
];
export const BRAND_DESCRIPTION = "TheBenzzCreations is an independent digital studio in New Delhi, India, founded by Khushal Sehrawat. It builds websites, mobile apps, custom business software and AI automation for companies in India, the United States, the United Kingdom, the UAE and Canada.";
/** Short, quotable studio summary for the homepage and /about. */
export const STUDIO_SUMMARY = `${BRAND_DESCRIPTION} Recent work includes the website, companion app and business software for INOX Decor.`;
/** Every published guide is credited to the founder. */
export const DEFAULT_AUTHOR = "khushal-sehrawat";

export type Faq = { id: string; category: string; question: string; answer: string; path: string; link: string };
export const faqs: Faq[] = [
  ...agencyFaqs,
  ...fastDeliveryGuide.faqs.map(({ question, answer }, index) => ({ id: `fast-delivery-${index + 1}`, category: "Development Timelines", question, answer, path: `/blog/${fastDeliveryGuide.slug}`, link: "Plan website and app delivery" })),
  { id: "crm-requirements", category: "Custom Software", question: "What should we prepare before commissioning a custom CRM?", answer: "Map how an enquiry becomes a customer, identify who owns each stage and collect anonymised sample records. List required permissions, reports and integrations. Separate launch requirements from later improvements so the first release can be tested against a complete sales workflow.", path: "/blog/custom-crm-requirements-checklist", link: "Prepare your CRM requirements" },
  { id: "data-migration", category: "Custom Software", question: "How should we plan moving data from spreadsheets or an old system?", answer: "Inventory the records, agree field mappings and decide how duplicates and missing values will be handled. Test with a limited export, reconcile totals and relationships, and agree a cutover and recovery plan before switching systems. Migration effort depends on the source data and available exports.", path: "/blog/business-data-migration-checklist", link: "Plan a data migration" },
  { id: "content-editing", category: "Website Development", question: "Will our team be able to edit website content?", answer: "Editing access depends on the agreed CMS and templates. Identify which pages, images and records your team needs to change, then include editor roles, previews and training in the scope. Confirm these workflows during acceptance testing.", path: "/services/website-development", link: "Discuss website editing requirements" },
  { id: "project-changes", category: "Development Timelines", question: "What happens when requirements change during development?", answer: "Record the requested change, why it is needed and which agreed deliverables it affects. Review its effect on cost, dependencies, testing and delivery dates before approving the revised scope. Smaller improvements can be placed in a later release when they are not essential for launch.", path: "/blog/website-project-brief", link: "Define scope and acceptance" },
  { id: "launch-acceptance", category: "Maintenance and Support", question: "What should we check before approving a website or software launch?", answer: "Test the agreed user journeys with representative roles and records, including failures and empty states. Confirm enquiry delivery, account access, editing, redirects and integrations where applicable. Record unresolved issues and assign launch, recovery and support responsibilities before approval.", path: "/blog/website-launch-handover-checklist", link: "Review the launch checklist" },
  { id: "account-handover", category: "Maintenance and Support", question: "Which accounts and documentation should a project handover include?", answer: "Agree ownership and access for the domain, hosting, source repository, CMS, analytics and relevant third-party services. Request setup instructions, release and recovery procedures, and a list of recurring costs. Transfer access securely and remove temporary permissions when they are no longer needed.", path: "/blog/website-launch-handover-checklist", link: "Plan your project handover" },
  { id: "crm-permissions", category: "Custom Software", question: "How do we define staff permissions in a CRM or customer portal?", answer: "List the records and actions each role needs, including viewing, editing, exporting and approving. Decide whether access is limited by team, account or record ownership. Test both allowed and denied actions rather than relying only on hidden navigation buttons.", path: "/blog/custom-crm-requirements-checklist", link: "Define CRM roles and access" },
  { id: "integration-failures", category: "Technologies and Integrations", question: "What should happen when a third-party integration fails?", answer: "Define how failed requests are recorded, who is alerted and how work can be retried without creating duplicate records. Agree which system owns the data and how conflicting updates are reconciled. Include a visible status or manual recovery route for the people operating the workflow.", path: "/blog/business-data-migration-checklist", link: "Review data ownership and reconciliation" },
  { id: "website-cost", category: "Project Pricing", question: "How much does a custom business website cost?", answer: "Pricing depends on page count, content, design, integrations and review requirements. Prepare a list of essential functions and ask for an itemised scope that separates development from hosting, subscriptions and ongoing support.", path: "/pricing", link: "What determines a project quote" },
  { id: "website-timeline", category: "Development Timelines", question: "How long does it take to develop a professional website?", answer: "The schedule depends on scope, content readiness, integrations and review cycles. A launch date should follow discovery and account for content approval, testing and external dependencies; a general estimate is not a delivery commitment.", path: "/contact", link: "Discuss your launch requirements" },
  { id: "wordpress-nextjs", category: "Website Development", question: "What is the difference between WordPress and Next.js?", answer: "WordPress provides a content management system and plugin ecosystem. Next.js is a React framework for custom websites and applications; editing workflows usually require a separate CMS. Choose around publishing needs, custom behaviour and the team responsible for maintenance.", path: "/services/website-development", link: "Explore website development" },
  { id: "rebuild", category: "Website Development", question: "Can you improve or rebuild an existing website?", answer: "Yes. A review can identify which content, URLs and integrations to retain before proposing a redesign. Share the current URL and specific problems so performance, usability and migration work can be scoped.", path: "/work", link: "See published website examples" },
  { id: "idea-to-app", category: "Custom Software", question: "Can you build a web application from an existing business idea?", answer: "An idea can be developed into a brief by identifying users, a core workflow, required data and acceptance criteria. Start with the smallest useful release and investigate integrations before committing to a larger feature list.", path: "/services/custom-software-development", link: "Custom software scope and deliverables" },
  { id: "software-saas", category: "Custom Software", question: "What is the difference between custom software and SaaS?", answer: "Custom software describes how a product is built for particular requirements. SaaS describes software delivered as an online service, commonly by subscription. A custom-built product can itself be SaaS; the practical decision is whether an existing product fits your workflow.", path: "/blog/custom-software-vs-off-the-shelf", link: "Compare building and buying software" },
  { id: "dashboards", category: "Custom Software", question: "Can you build admin dashboards, inventory systems and customer portals?", answer: "Yes, these workflows can be scoped. Define the user roles, records, permissions, reporting and existing data sources first. Migration and connections to current tools need separate review.", path: "/services/custom-software-development", link: "Explore business systems" },
  { id: "ios-android", category: "Mobile Applications", question: "Can you build Android and iOS apps from one codebase?", answer: "React Native can share much of an application's code across Android and iOS. Device features, platform-specific behaviour and testing still need attention on both platforms. Requirements determine whether that approach fits.", path: "/services/mobile-app-development", link: "Plan a mobile application" },
  { id: "website-or-app", category: "Mobile Applications", question: "How can a startup choose between a website and a mobile app?", answer: "Start with the task and how often users return. A responsive website is accessible through a link and suits discovery and occasional tasks. An app may fit repeat use, notifications or device capabilities when those justify installation and store maintenance.", path: "/services/mobile-app-development", link: "Discuss the right first release" },
  { id: "payments", category: "E-commerce", question: "Can you integrate payment gateways and third-party APIs?", answer: "Integrations can be scoped after reviewing API access, authentication, provider availability and merchant requirements. Payment methods, supported currencies and settlement depend on the provider and your business account.", path: "/services/ecommerce-development", link: "Explore commerce integrations" },
  { id: "automation", category: "AI and Automation", question: "How can AI automation reduce repetitive business work?", answer: "Potential uses include drafting enquiry summaries, classifying documents and retrieving approved internal information. Pick a measurable task, test representative examples and keep human review for consequential decisions. Provider costs and data handling belong in the scope.", path: "/services/ai-integration-automation", link: "Explore practical AI integration" },
  { id: "estimate", category: "Project Pricing", question: "How do you estimate a development project?", answer: "An estimate starts with goals, user journeys, required features and integrations. Content, access, dependencies, testing and handover also affect effort. Share essential features separately from later ideas to make the proposal easier to compare.", path: "/blog/website-project-brief", link: "Prepare a useful project brief" },
  { id: "support", category: "Maintenance and Support", question: "What happens after a website or app launches?", answer: "Hosting, monitoring, updates, backups and support responsibilities should be agreed before launch. Maintenance can be discussed as a separate scope. Ask which systems are covered, who holds account access and how future changes are requested.", path: "/contact", link: "Discuss maintenance requirements" },
  { id: "ownership", category: "Maintenance and Support", question: "Do clients own the source code?", answer: "Source-code rights, repository access and handover are contractual terms to confirm in the proposal. Third-party libraries, fonts, plugins and hosted services may have separate licences. Ask for these distinctions before approving a project.", path: "/terms", link: "How project terms are agreed" },
  { id: "international", category: "Working Internationally", question: "Do you work with clients in the United States, UK, Canada, UAE and India?", answer: "TheBenzzCreations accepts remote project enquiries from these markets and worldwide. The studio is based in New Delhi, India. Discuss your time zone, review availability and market requirements during discovery.", path: "/global-services", link: "How international collaboration works" },
  { id: "communication", category: "Working Internationally", question: "How do international clients communicate during development?", answer: "Agree communication channels, meeting overlap, decision makers and review milestones before starting. Written requirements and consolidated feedback help teams in different time zones keep decisions clear. Availability and response expectations are confirmed for each engagement.", path: "/global-services", link: "Plan remote delivery" },
  { id: "technology", category: "Technologies and Integrations", question: "Which technologies can you use for a project?", answer: "Published capabilities include React, Next.js, React Native, Node.js and Java / Spring Boot. The choice follows the required interface, integrations, hosting and maintenance needs. A technology name alone does not establish the best fit.", path: "/services", link: "Compare the studio's services" },
];

const legacyInsights = [
  {
    slug: "custom-crm-requirements-checklist", key: "custom-crm-requirements-checklist",
    published: "2026-12-09",
    title: "Custom CRM Requirements Checklist | TheBenzzCreations",
    description: "Plan a custom CRM with clear sales stages, record ownership, staff permissions, integrations and acceptance checks before committing to development.",
    h1: "What to include in a custom CRM requirements checklist",
    intro: "A CRM brief should explain how your team handles a real enquiry from arrival to follow-up. Start with that journey, the records it needs and the decisions people make, then decide which screens and automations support it.",
    service: "custom-software-development",
    sections: [
      ["Map one complete sales journey", "Write down where an enquiry arrives, who reviews it, how it is assigned and what qualifies it for the next stage. Include a lost opportunity, an unresponsive customer and a reopened enquiry. Name the person responsible for each transition. This exposes missing responsibilities before they become ambiguous statuses in a new application."],
      ["Define records and their relationships", "Separate a company, contact, enquiry and opportunity when they represent different things in your workflow. A company might have several contacts and several open opportunities. Collect anonymised examples showing required fields, optional values and duplicate records. Decide what happens when an employee leaves a customer organisation or a lead becomes an existing customer."],
      ["Specify actions for each role", "Create a role matrix covering viewing, creating, editing, exporting, assigning and deleting records. A salesperson may need access to their own pipeline while a manager reviews a team. Describe exceptions explicitly. Acceptance checks should include a user attempting an action outside their role, including through a direct record link."],
      ["Give integrations a clear owner", "List the forms, email services, accounting tools and existing databases that need to exchange information. For each connection, name the source of truth, required operation and access owner. Define how failures are surfaced and retried. For example, a repeated form delivery should update or flag the existing enquiry according to agreed rules rather than silently creating several leads."],
      ["Turn reporting requests into definitions", "A request for a sales dashboard is incomplete without definitions. Specify whether pipeline value includes unqualified leads, which date controls monthly reporting and how closed opportunities are treated. Use a small sample dataset with expected totals so the team can verify the report together. Keep a distinction between recorded activity and a proven business outcome."],
      ["Agree a first release and demonstrate it", "Choose one complete workflow for the first release: capture an enquiry, assign it, record follow-up, change its stage and produce the agreed report. Test this with representative users and sample records. Put later features in a separate backlog. Include migration, training, recurring services and support responsibilities in the proposal so the interface is only one part of the delivery decision."],
    ],
  },
  {
    slug: "business-data-migration-checklist", key: "business-data-migration-checklist",
    published: "2026-12-09",
    title: "Business Data Migration Checklist | TheBenzzCreations",
    description: "Prepare a business data migration with source inventories, field mappings, trial imports, reconciliation, cutover ownership and a practical recovery plan.",
    h1: "How to plan a business data migration before switching systems",
    intro: "Moving business data is a controlled change to the records people rely on. A useful migration plan defines what moves, what stays behind, how accuracy is checked and who can approve the switch to the new system.",
    service: "custom-software-development",
    sections: [
      ["Inventory the sources before choosing an import format", "List spreadsheets, databases, attachments and records held in third-party tools. Identify the owner of each source and confirm which exports are available. Record the number of records, important relationships and the date of the export. Start with a limited, approved sample rather than distributing a complete customer database for an initial estimate."],
      ["Write down the mapping decisions", "For every destination field, record its source, transformation and missing-value rule. Check date formats, currencies, identifiers and whether leading zeros matter. Keep historical identifiers when they are needed to trace an imported record back to its source. Ask the business owner to approve ambiguous mappings instead of inventing a value that merely satisfies a required field."],
      ["Resolve duplicates without losing context", "Agree what counts as a duplicate and which values take priority when records disagree. A shared email address does not always mean two contacts are the same person. Keep an exception list for cases that need review. Preserve a trace of merged identifiers so attached notes, orders or opportunities can still be connected to the correct destination record."],
      ["Rehearse with representative records", "Run a trial import into an isolated environment using records that include missing fields, unusual characters, attachments and linked entities. Check both totals and meaningful relationships. For example, matching the customer count is insufficient if orders point to the wrong customer. Record rejected rows with actionable reasons and repeat the import after correcting the underlying mapping."],
      ["Define the cutover and recovery decision", "Decide when the old system stops accepting changes, how updates made after the trial are captured and who signs off the final import. Keep an agreed copy of the source and test the recovery procedure. Specify the conditions that would postpone the switch or trigger a return to the old workflow, including how any new records would be reconciled."],
      ["Assign responsibility after the switch", "Give users a route to report missing or incorrect records and assign someone to investigate exceptions. Confirm which system now owns each record and when temporary exports and migration access can be removed under the agreed handling rules. Keep the mapping, reconciliation results and handover notes together so later fixes do not depend on one person's memory."],
    ],
  },
  {
    slug: "website-launch-handover-checklist", key: "website-launch-handover-checklist",
    published: "2026-12-09",
    title: "Website Launch & Handover Checklist | TheBenzzCreations",
    description: "Prepare a website launch with user journey checks, enquiry testing, URL redirects, account ownership, recovery procedures and clear support responsibilities.",
    h1: "A practical website launch and handover checklist",
    intro: "Launch approval should be based on observable checks and clear ownership. Use the agreed scope to decide whether visitors can complete their tasks and whether your team can operate the website after the development work ends.",
    service: "website-development",
    sections: [
      ["Test the journeys that matter", "List the tasks visitors should complete, such as finding a service, reviewing a project and submitting an enquiry. Walk through each task on a phone and a desktop, then repeat essential actions using the keyboard. Check validation, empty states and failure messages. Assign an owner and expected result to every acceptance item so approval has a concrete basis."],
      ["Verify enquiry delivery beyond the success message", "Submit representative test enquiries and confirm they reach the intended inbox or business system with the required fields. Check what happens if delivery fails or a visitor submits twice. Confirm the destination owner knows how to recognise and respond to incoming requests. Remove test submissions from operational records using the team's agreed process."],
      ["Review content and retained URLs", "Confirm contact details, service descriptions, images and downloadable files against the approved content. For a replacement website, test redirects from important existing URLs and make sure internal links lead directly to the intended pages. Review page titles, canonical URLs, sitemap entries and indexing settings. These checks support discovery but do not promise a search position."],
      ["Confirm who controls the accounts", "List the domain registrar, DNS, hosting, source repository, CMS, analytics and integration accounts relevant to the project. Confirm the agreed owners have working access and recovery methods. Document recurring subscriptions and renewal responsibility. Transfer credentials through an appropriate secure method rather than placing them in a general handover document."],
      ["Rehearse publishing and recovery", "Ask the content owner to make an agreed edit, preview it and publish it using their own role. Document how releases are deployed, where backups apply and how a failed change is reversed. Check that a recovery procedure covers the actual content and data involved; a source-code copy alone may not restore uploaded files or database records."],
      ["Make the support boundary explicit", "Record known issues, their impact and who accepted them. Agree who handles incidents, routine updates, content changes and third-party account problems after launch. Specify the support contact and any contracted response arrangements. Finish with a written approval that identifies the release, remaining work and the person responsible for operating the website."],
    ],
  },
  {
    slug: "website-project-brief", key: "website-project-brief", title: "Prepare a Website Project Brief | TheBenzzCreations",
    published: RESOURCE_DATE,
    description: "Prepare a website brief: audience, user journeys, content, integrations, budget and acceptance criteria and launch responsibilities before requesting quotes.",
    h1: "What to prepare before hiring a website development agency",
    intro: "A useful brief explains the decisions a website must support. You do not need a finished technical specification, but clear inputs make scope and estimates easier to compare.",
    service: "website-development",
    sections: [
      ["A brief you can copy into your enquiry", "Business goal: [the visitor action and why it matters]. Audience: [customer types, countries, languages and devices]. First release: [one complete journey, including failure handling]. Content: [page list, existing URLs, approved assets and named content owner]. Editing: [who updates which records]. Integrations: [provider, required operation, available documentation and access owner]. Constraints: [launch reason, budget envelope, currency and review availability]. Acceptance: [observable checks and the person signing off]. Handover: [repository, domain, hosting, analytics and support owners]. Replace each bracket with a specific answer; mark unknowns for discovery."],
      ["Worked example: a service business enquiry site", "A useful first release might contain five service pages, two reviewed project examples and an enquiry journey. The business supplies final copy and images; the team implements reusable templates, form validation, email delivery and confirmation. Acceptance includes keyboard completion, a delivery-failure test, working internal links and redirects from retained legacy URLs. Checkout, customer accounts, translations and a CRM integration are excluded until separately scoped. Attach sample content and ask suppliers to flag dependencies before comparing their totals."],
      ["Start with one business goal", "Describe the audience and the action that matters: requesting an estimate, booking an appointment or placing an order. List the information visitors need before taking that action. For a service business, that might mean service scope, examples, coverage and a contact route rather than a large feature list."],
      ["Inventory the content and URLs", "List existing pages, useful search landing pages, images and downloadable files. Identify who approves copy and whether new writing or photography is required. If replacing a site, keep an inventory of important URLs so redirects can be planned before launch. Do not send passwords in a brief."],
      ["Describe a complete user journey", "Instead of asking for a booking feature, describe who chooses a slot, where availability comes from, what happens after submission and how cancellations work. Include empty states and errors. Mark each feature as essential for launch or suitable for a later phase."],
      ["Make integrations and constraints explicit", "Name the CRM, payment provider, CMS or inventory tool already in use. Share public documentation where available and identify who can authorise access. Mention required languages, target markets, accessibility needs and hosting restrictions. Unknown dependencies should remain investigation items in the proposal."],
      ["Compare scope, not just totals", "Ask proposals to separate design, content work, development, migration, testing, subscriptions and ongoing support. State a budget range if you have one and explain the reason behind a deadline. A cheaper total can cover fewer review rounds or exclude a dependency you assumed was included."],
      ["Agree what ready to launch means", "Choose observable acceptance checks: an enquiry reaches the intended destination, navigation works on a phone, key pages can be indexed and the team can update agreed content. Confirm account ownership, source-code terms, backups and maintenance responsibilities in writing. Use the brief to start discovery rather than to promise an unreviewed delivery date."],
    ],
  },
  {
    slug: "custom-software-vs-off-the-shelf", key: "custom-software-vs-off-the-shelf", title: "Custom Software vs Off-the-Shelf Tools | TheBenzzCreations",
    published: RESOURCE_DATE,
    description: "Compare custom software and existing tools using workflow fit, integrations, migration, operating costs and long-term maintenance before choosing your approach.",
    h1: "Custom software vs off-the-shelf tools: how to decide",
    intro: "Start with the workflow that is failing, then compare ways to improve it. Building a new system is one option; configuring or connecting existing software may solve the problem with less ongoing responsibility.",
    service: "custom-software-development",
    sections: [
      ["Buy when the workflow is already well served", "An existing tool can be a good fit for common tasks such as appointment scheduling, standard invoicing or a simple sales pipeline. Trial the actual workflow with representative users and records. Check exports, permissions and integration access on the plan you would purchase, rather than relying on a feature checklist."],
      ["Consider custom work when constraints are structural", "A tailored system may make sense when roles, approvals or data relationships repeatedly force workarounds. For example, stock allocation across projects with staged approvals may not fit a basic inventory screen. Document the failed steps and their consequences before deciding that a complete rebuild is necessary."],
      ["Price the whole operating life", "Compare subscriptions, per-user fees, integration charges, migration, training and administrative effort with the design, build, hosting and maintenance cost of custom software. Include the cost of changing requirements. A custom product needs someone responsible for updates and incidents after its initial release."],
      ["Test the hardest integration first", "Check authentication, API limits, data exports and failure handling. A short technical investigation can reveal whether a planned connection is feasible before a larger build. Avoid assuming that a tool with an API supports every required action or that data can be migrated without reconciliation."],
      ["Use a hybrid approach where it fits", "Keep useful systems and add a focused interface or automation around the missing workflow. A dashboard that reads approved records may be enough; replacing the source system adds migration and operational risk. Define which system owns each record and how conflicting updates will be handled."],
      ["Choose a small, testable first step", "Write down the task, current bottleneck, users, data sources and a measurable acceptance condition. Review whether configuration, integration or a focused custom release can meet it. Agree security, access, backup and support responsibilities before adopting the result as a business-critical system."],
    ],
  },
];

const existingInsights: EditorialArticle[] = [
  fastDeliveryGuide,
  ...agencyGuides,
  ...flagshipArticles,
  ...buyingGuides,
  ...legacyInsights.map((article): EditorialArticle => ({
    ...article,
    answer: article.intro,
    category: article.service === "website-development" ? "Development Guides" : "Business Software",
    published: article.published,
    updated: article.slug === "website-project-brief" ? "2026-11-27" : article.published,
    sections: article.sections.map(([heading, text]) => [heading, `<p>${text}</p>`]),
    faqs: [],
    sources: [],
    related: article.service === "website-development"
      ? ["website-development-cost", "wordpress-vs-nextjs-vs-shopify", "software-needed-to-start-a-business"]
      : ["software-needed-to-start-a-business", "ai-automation-for-small-business", "mobile-app-development-cost"],
    cta: "Bring your requirements and existing systems to a project discussion.",
  })),
];

const authored = loadArticles({ includeScheduled: true }).map(article => ({ ...article, category: existingInsights.find(existing => existing.category.toLowerCase() === article.category.toLowerCase())?.category || article.category }));
const datedInsights = existingInsights.map(article => ({ ...article, published: blogPublicationDates[article.slug] || article.published }));
export const insights = selectPublishedArticles(datedInsights, authored).sort((a, b) => b.published.localeCompare(a.published)).map(approvedPricingContent).map(searchContentUpdate).map(contextualLinks).map(article => ({ ...article, author: DEFAULT_AUTHOR }));
export const scheduledArticleSlugs = [...new Set([...existingInsights, ...authored].map(article => article.slug))].filter(slug => !insights.some(article => article.slug === slug));

export const resourcePages = [
  ...archivesFor(insights).map(archiveMetadata),
  { path: "/faq", key: "faq", title: "Development, Pricing & Project FAQs | TheBenzzCreations", description: "Answers about websites, mobile apps, software, e-commerce, AI integration, project estimates, support and working remotely with TheBenzzCreations worldwide." },
  { path: "/global-services", key: "global-services", title: "International Development Services | TheBenzzCreations", description: "Work remotely with our New Delhi development studio from the US, UK, Canada, UAE, India or elsewhere. Plan scope, reviews, integrations and project handover." },
  { path: "/blog", key: "insights", title: "Business Technology & Development Guides | TheBenzzCreations", description: "Practical website, app, e-commerce and AI automation guides for business owners: compare platforms, plan budgets and choose the right systems before building." },
  ...insights.map((item) => ({ path: `/blog/${item.slug}`, key: item.key, title: item.title, description: item.description })),
];

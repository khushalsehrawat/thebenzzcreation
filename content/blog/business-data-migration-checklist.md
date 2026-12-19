---
{
  "title": "Data Migration Checklist for Switching Business Software",
  "description": "Use this data migration checklist to inventory sources, map fields, clean duplicates, rehearse imports, test results and plan cutover when switching software.",
  "date": "2026-12-09",
  "publishDate": "2026-12-09",
  "updated": "2026-12-19",
  "author": "khushal-sehrawat",
  "tags": ["custom-software-development", "planning"],
  "category": "Business Software",
  "service": "custom-software-development",
  "h1": "Data migration checklist: how to plan a business data migration before switching systems",
  "intro": "Moving business data is a controlled change to the records people rely on. A useful migration plan defines what moves, what stays behind, how accuracy is checked and who can approve the switch to the new system.",
  "answer": "A data migration checklist lists every source, field mapping, cleaning rule, trial import, reconciliation check, cutover step and recovery option, each with a named owner. Use it to decide objectively whether the new system is ready, rather than relying on a successful import message.",
  "related": [
    "custom-crm-requirements-checklist",
    "custom-erp-development-cost",
    "custom-software-vs-off-the-shelf"
  ],
  "sources": [],
  "cta": "Share your brief and we'll send a scoped estimate",
  "faq": [
    {
      "question": "What should a data migration checklist include?",
      "answer": "A data migration checklist should cover a source inventory, field mapping, cleaning and duplicate rules, a trial import, reconciliation checks, a cutover plan, a recovery option and post-switch ownership. Give each item a named owner and an acceptance condition so the team can judge objectively whether the new system is ready."
    },
    {
      "question": "How do I create a data migration checklist for implementation?",
      "answer": "Work backwards from the go-live date. List every source and its owner, agree mappings and cleaning rules, schedule a trial import and reconciliation, then set cutover and recovery steps. Review the checklist with the implementation team and update it after every rehearsal, not only at project kickoff."
    },
    {
      "question": "What data can I bring over when I switch software?",
      "answer": "You can usually bring over structured records such as contacts, customers, products, orders and invoices with their relationships, plus attachments where the new system supports them. What transfers depends on available export formats and the destination's import limits. Confirm each data type early and decide what to archive instead."
    },
    {
      "question": "How do you test data after migration?",
      "answer": "Compare record counts, spot-check real records against the source and verify relationships, such as orders linked to the right customer. Reconcile business totals, review rejected rows and have the data owner sign off a rehearsal import before the final cutover. Repeat the checks after go-live."
    }
  ]
}
---
## What should a data migration checklist include?

A data migration checklist should cover a source inventory, field mapping, cleaning and duplicate rules, a trial import, reconciliation checks, a cutover plan, a recovery option and post-switch ownership. Give each item a named owner and an acceptance condition so the team can judge objectively whether the new system is ready.

In practice the checklist is a table with one row per task: what is being done, who owns it, what evidence shows it is finished and which later task depends on it. Keep it in a shared place that the business owner, the implementation team and anyone who edits the source data can all see.

- **Sources:** every spreadsheet, database, mailbox export and third-party tool that holds records, with an owner for each.
- **Scope:** what will be migrated, what will be archived and what will be left behind on purpose.
- **Mapping:** the source, transformation and missing-value rule for each destination field.
- **Quality:** duplicate rules, required fields and a list of known problems.
- **Rehearsal:** at least one trial import with recorded results and corrections.
- **Cutover:** the freeze point, final import, sign-off and communication plan.
- **Recovery:** the conditions for postponing the switch and the steps for returning to the old workflow.
- **Afterwards:** who handles missing or wrong records and when temporary access is removed.

## How do I create a data migration checklist for implementation?

Work backwards from the go-live date. List every source and its owner, agree mappings and cleaning rules, schedule a trial import and reconciliation, then set cutover and recovery steps. Review the checklist with the implementation team and update it after every rehearsal, not only at project kickoff.

Start by asking the team that will use the new system which records they cannot work without on the first day. Those records set the order of work. Then ask each source owner what an export looks like, how often the data changes and who is allowed to approve moving it. A migration that depends on one person's memory of how a spreadsheet works is a risk to note in the plan.

Attach dates and dependencies to each task. A mapping cannot be approved until the destination fields are known, and a trial import cannot start until the mapping exists. If your software is being built or configured as part of the same project, agree these dates with the same schedule; our [custom software development](/services/custom-software-development) work treats migration as a delivery task with its own acceptance checks, and the [ERP partner selection guide](/blog/choose-erp-implementation-partner) shows the same discipline applied to larger systems.

## What data can I bring over when I switch software?

You can usually bring over structured records such as contacts, customers, products, orders and invoices with their relationships, plus attachments where the new system supports them. What transfers depends on available export formats and the destination's import limits. Confirm each data type early and decide what to archive instead.

Some data moves easily and some does not. Plain records with clear identifiers are the simplest. Activity history, comments, permissions, automation rules and reports often cannot be imported as they are, because the new system models them differently. Treat those as rebuild or archive decisions rather than assuming they will arrive.

- **Usually migratable:** customer and contact records, product lists, price lists, orders, invoices and their line items.
- **Needs a decision:** attachments, notes, email history, audit trails and closed historical records.
- **Often rebuilt, not moved:** workflows, user roles, report layouts and integrations.

Ask the provider of the old system which export formats are available and whether they include identifiers that link records together. Ask the destination which import methods it supports and what limits apply. If an export drops relationships, plan how they will be restored before you promise the business a full history.

## How do you test data after migration?

Compare record counts, spot-check real records against the source and verify relationships, such as orders linked to the right customer. Reconcile business totals, review rejected rows and have the data owner sign off a rehearsal import before the final cutover. Repeat the checks after go-live.

Testing has three layers, and a migration that passes only the first is not tested.

### Counts and completeness

Compare the number of records in the source and destination for each entity, and explain every difference. A rejected row with a clear reason is acceptable; an unexplained gap is not.

### Relationships and meaning

Open a sample of records chosen by the business, not only by the technical team. Check that a customer shows the right orders, that dates and currencies read correctly and that attachments open. Matching a total number of customers is not enough if the orders point to the wrong ones.

### Business totals and sign-off

Reconcile figures the business already trusts, such as open balances or stock quantities, against the agreed source on the export date. The person who owns the data should approve the result in writing, and any known differences should be recorded with a decision on how they will be handled.

## The checklist in detail

The following steps expand each item above. Use them as the working section of your plan.

## Inventory the sources before choosing an import format

List spreadsheets, databases, attachments and records held in third-party tools. Identify the owner of each source and confirm which exports are available. Record the number of records, important relationships and the date of the export. Start with a limited, approved sample rather than distributing a complete customer database for an initial estimate.

## Write down the mapping decisions

For every destination field, record its source, transformation and missing-value rule. Check date formats, currencies, identifiers and whether leading zeros matter. Keep historical identifiers when they are needed to trace an imported record back to its source. Ask the business owner to approve ambiguous mappings instead of inventing a value that merely satisfies a required field.

## Resolve duplicates without losing context

Agree what counts as a duplicate and which values take priority when records disagree. A shared email address does not always mean two contacts are the same person. Keep an exception list for cases that need review. Preserve a trace of merged identifiers so attached notes, orders or opportunities can still be connected to the correct destination record.

## Rehearse with representative records

Run a trial import into an isolated environment using records that include missing fields, unusual characters, attachments and linked entities. Check both totals and meaningful relationships. Record rejected rows with actionable reasons and repeat the import after correcting the underlying mapping.

## Define the cutover and recovery decision

Decide when the old system stops accepting changes, how updates made after the trial are captured and who signs off the final import. Keep an agreed copy of the source and test the recovery procedure. Specify the conditions that would postpone the switch or trigger a return to the old workflow, including how any new records would be reconciled.

## Assign responsibility after the switch

Give users a route to report missing or incorrect records and assign someone to investigate exceptions. Confirm which system now owns each record and when temporary exports and migration access can be removed under the agreed handling rules. Keep the mapping, reconciliation results and handover notes together so later fixes do not depend on one person's memory.

## Key terms: data migration, mapping, reconciliation and cutover

Searchers and vendors use these words loosely, so agree on them early.

### Data migration vs data import

An import loads records into a system. A migration is the whole controlled move: choosing what moves, cleaning it, mapping it, loading it, testing it and switching over.

### Data mapping

The documented rule that says which source field feeds which destination field, and how values are transformed on the way.

### Reconciliation

Comparing the migrated data with the source to prove it is complete and correct, using counts, relationships and business totals.

### Cutover and rollback

Cutover is the moment the new system becomes the working record. Rollback is the agreed way back to the old system if the cutover checks fail.

If the data is moving into a new CRM, the [custom CRM requirements checklist](/blog/custom-crm-requirements-checklist) shows how to describe the records and roles first. If the destination is an ERP, the [custom ERP development cost guide](/blog/custom-erp-development-cost) explains how migration affects scope, and our [custom ERP development](/services/custom-erp-development) service covers the delivery side.

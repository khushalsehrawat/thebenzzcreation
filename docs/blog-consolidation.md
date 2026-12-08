# Blog consolidation plan (prepared 2026-12-08, nothing deleted)

Recommendations are based on topical overlap, the repo's keyword map (`docs/blog-keyword-map.md`) and commit
`5a46bf4` (titles aligned with queries **already earning impressions**). I did not have Search Console data here.
**Before you merge anything**, compare 3 months of GSC clicks and impressions for each pair. If the "merge" post
outperforms the "keep" post, swap them.

## How to execute a merge
1. Move the unique, still-accurate sections of the merged post into the kept post, then bump the kept post's `updated`.
2. Remove the merged post from its source (`lib/editorial-buying-guides.ts`, `lib/editorial.ts` or `content/blog/*.md`).
   The sitemap, feed, llms files and blog archives are all derived from `insights`, so the URL drops out of them on its own.
3. Uncomment the matching redirect in `next.config.ts` (the `consolidatedBlogRedirects` block).
4. Update internal links that point at the merged slug (`npm run seo:check` fails on broken links).

## Group 1: Cost guides
| Post | Recommendation | Why |
|---|---|---|
| `website-development-cost-2026` | **Keep** | Distinct intent (website budget); India-focused title. |
| `mobile-app-development-cost-2026` | **Keep** | Distinct intent (app platforms, store and release costs). |
| `custom-software-development-cost` | **Keep (absorbs ERP cost)** | General business-software budget page. |
| `custom-erp-development-cost` | **Merge → `custom-software-development-cost`** | Same budgeting model with an ERP/migration focus. Add it as an "ERP and migration costs" section. |

## Group 2: ERP
| Post | Recommendation | Why |
|---|---|---|
| `custom-erp-software-companies-comparison` | **Keep (ERP hub)** | Retitled in 5a46bf4 because it already earns impressions ("Bespoke ERP vs Odoo and ERPNext"). |
| `choose-erp-implementation-partner` | **Merge → `custom-erp-software-companies-comparison`** | Partner scoring and rollout overlap the provider comparison. Keep its 4 FAQs as a "Choosing a partner" section. |
| `custom-erp-development-cost` | See Group 1 | Redirect to the software cost guide. Link it from the ERP hub. |

## Group 3: "Best companies / agencies" listicles
| Post | Recommendation | Why |
|---|---|---|
| `ui-ux-design-agencies-apps-ecommerce` | **Keep** | Earning impressions (5a46bf4); distinct vertical. |
| `ecommerce-development-companies-custom-workflows` | **Keep** | Earning impressions (5a46bf4); distinct vertical. |
| `mobile-app-development-companies-worldwide` | **Keep** | Broader slug; refreshed 2026-11-27. |
| `app-development-agencies-design-engineering-support` | **Merge → `mobile-app-development-companies-worldwide`** | Both evaluate mobile agencies. Fold design/support continuity in as a section. |
| `choose-software-development-agency` | **Keep** | General agency-selection hub. |
| `offshore-development-studio-checklist` | **Merge → `choose-software-development-agency`** | The offshore checklist duplicates the agency-selection criteria. |
| `web-development-companies-international-businesses` | **Keep** | Website-specific intent, separate from the software agency hub. |
| `ai-automation-integration-providers`, `crm-software-providers-growing-businesses`, `project-management-software-distributed-international-teams` | **Keep** | Different product categories; no real overlap. |

## Redirects to enable after merging
These are already in `next.config.ts`, commented out:
- `/blog/custom-erp-development-cost` → `/blog/custom-software-development-cost`
- `/blog/choose-erp-implementation-partner` → `/blog/custom-erp-software-companies-comparison`
- `/blog/app-development-agencies-design-engineering-support` → `/blog/mobile-app-development-companies-worldwide`
- `/blog/offshore-development-studio-checklist` → `/blog/choose-software-development-agency`

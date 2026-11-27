# Editorial content

`blog/*.md` uses JSON-compatible YAML frontmatter between `---` lines. Required fields: title, description, date, publishDate, updated, author, tags, faq, h1, intro, answer, category and service. Optional fields include related, sources, cta and steps.

Sections start with `## `. Supported Markdown includes paragraphs, links, bold, lists, H3s and tables. No executable JSX, runtime compiler or new dependency is needed. Imported existing articles use explicitly trusted authored HTML. Do not accept user-supplied HTML in this system.

Set `publishDate` to a real ISO date (`YYYY-MM-DD`). It controls publication at build time using the UTC calendar date. Existing posts retain their original publication date. A future post is excluded from routes, archives, sitemap, RSS and generated discovery content; it cannot reveal an older version with the same slug. Links to scheduled posts retain their text without a dead link. Run a new build on or after the intended date: this repository does not add a scheduler or deploy automatically.

Update `updated` only after an editorial change; it must be a real date, not a build timestamp. Use the studio as author until a real person approves attribution. Add verified authors in `src/lib/site.ts`, then use the author's slug in `author`. Prices, timelines, customer evidence and qualifications require evidence and permission. `npm run content:check` enforces content length and frontmatter without a fixed article count. `npm run build` generates social images and discovery resources, validates schema and links, and checks unique metadata, canonical host, dates and noindex/sitemap consistency.

Taxonomy labels and stable slugs live in `lib/blog-taxonomy.ts`. Add a `displayName` there before using a new category or tag. Tags and pagination are always noindex; categories become indexable automatically at three published posts. Static-page revision dates live in `pageModified` in `src/lib/site.ts`; update the relevant date only when content changes.

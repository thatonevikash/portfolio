# Portfolio + engineering notebook

One Next.js App Router application with strict TypeScript. Portfolio, writing,
project directory, and playground all use the same root layout and GitHub-inspired
semantic CSS tokens. No blog proxy or separate frontend is required.

## Run locally

Requires Node.js 20.19+ (or 22.12+) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No API keys, network font downloads, or external
services are needed at runtime. Markdown parsing and highlighting stay on the
server; the only custom client components are navigation state and theme selection.
Production builds use two workers to reduce peak memory.

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
npm start
```

Linting uses Oxlint with the supported rules migrated from Next.js Core Web Vitals
and TypeScript. Run `npm run lint:fix` for automatic fixes. Native `no-unused-vars`
checks unused imports and locals; unused arguments and caught errors are allowed,
and names prefixed with `_` are ignored.

Formatting uses Oxfmt. Run `npm run format` to format the repository, including
articles. Generated output and the npm lockfile are excluded. Import groups retain
the previous ordering, with alphabetical sorting within each group instead of
line-length sorting. Named import/export and export-declaration line-length
sorting are no longer enforced. Some ESLint rules have no native Oxlint equivalent,
including `@next/next/no-location-assign-relative-destination`, React deprecation
checks, and experimental `react/require-render-return`.

VS Code recommends the Oxc extension for lint diagnostics, formatting on save,
and automatic lint fixes on explicit saves.

## Routes

- `/`: portfolio, engineering work, featured sample projects, recent writing.
- `/blog`: articles with combinable `?tag=Git&category=Engineering` filters.
- `/blog/[slug]`: article, heading anchors, TOC, reading time, older/newer links.
- `/cluster`: centralized typed sample project directory.
- `/playground`: coming soon.

## Add an article

Create a UTF-8 `.md` or `.mdx` file directly under `content/blog/`.
Its filename generates its slug; duplicate slugs fail the build. Nested content
directories are intentionally unsupported. Metadata validation and all derived
content types live in `src/lib/content-engine.ts`; the server-only entry point is
`src/lib/content.ts`.

```yaml
---
title: A useful title
description: A short description for readers and page metadata.
date: 2026-11-30
updated: 2026-11-30
author: Vikash Kumar
tags: [TypeScript, Architecture]
category: Engineering
draft: false
summary: An optional index-page summary.
sample: false
---
```

Title, description, date, and author are required. Dates use valid YYYY-MM-DD
strings; updated cannot precede date. Tags default to an empty list, category to
Engineering, draft/sample to false, and summary to description. Invalid metadata
fails with the source filename. Posts sort newest first, with slug as a stable
tie-breaker. Reading time counts parsed text/code at 220 words per minute.

Markdown supports GFM tables, task lists, fenced code, and duplicate-safe heading
anchors. Syntax highlighting supports common languages and leaves unknown
languages as plain code. Raw HTML and unsafe link protocols are removed.

MDX supports Markdown, attribute-free `<br />`, and static
`<Callout title="Note" type="note">...</Callout>` components. Callout title and type
are optional; type accepts note, warn, or idea. Separate block content inside
Callout with blank lines. Imports, exports, JavaScript expressions, arbitrary JSX,
and other attributes fail validation; content is never evaluated as JavaScript.
This is a custom implementation of the requested blog conventions, not a Fumadocs dependency.

## Drafts and preview

Development includes drafts with a visible preview badge. Production omits drafts
from listings, generated routes, and navigation. A direct request for an excluded
draft returns 404.

For an explicit **private preview build**, set `CONTENT_PREVIEW=true` on the build
and server processes. This includes draft routes and applies noindex metadata to
the entire preview app. This is a server/build setting, never a public URL toggle;
keep preview deployments access-controlled. Unset it and rebuild for publication.
Content edits require a new production build.

## Data and theme

Edit `src/data/cluster-projects.ts` to replace clearly labeled sample ideas.
Repository/demo URLs are nullable, HTTPS-typed fields; null renders a pending label,
never a fabricated link. Replace sample records/types with verified data when real
project links and statuses are available. Portfolio biographical details and named
open-source work come from the original landing page.

Theme tokens live in `src/styles/github-tokens.css`. Light, dark, and live system
preference modes work throughout the shell and prose. A small pre-paint script
restores the selected preference; system CSS also works without JavaScript.

## Imported articles

The seven original articles and their ten referenced images are now local to this
repository. Article filenames, titles, publication dates, authors, and prose are
preserved. Topics were added for filtering; decorative icon imports were replaced
with plain link labels, the cross-article link now uses /blog/, and literal syntax
in prose is escaped for MDX. Static Callout titles/types and line breaks are
supported without running JavaScript. The illustrative starter articles were removed.

No hosting or deployment changes are performed by this repository update.

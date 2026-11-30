import assert from "node:assert/strict";
import { mkdtemp, writeFile, rm, access } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

import { compilePost, loadPosts, validateMetadata, includeDrafts } from "../src/lib/content-engine";

const frontmatter = `---
title: Test article
description: A useful test description.
date: 2026-11-01
author: Test Author
tags: [TypeScript, Testing]
---
`;
const source = (body: string, draft = false) =>
  frontmatter.replace("tags:", `draft: ${draft}\ntags:`) + body;

test("Markdown renders GFM, syntax, unique anchors and matching internal links", async () => {
  const post = await compilePost(
    source(`## Hello *world*

[Jump](#hello-world)

## Hello world

## !!!

## Section

| Key | Value |
| --- | --- |
| a | b |

\`\`\`typescript
const value = "safe";
\`\`\`
`),
    "test",
  );
  assert.deepEqual(
    post.toc.map((entry) => entry.id),
    ["post-hello-world", "post-hello-world-1", "post-section", "post-section-1"],
  );
  for (const heading of post.toc) assert.ok(post.html.includes(`id="${heading.id}"`));
  assert.ok(post.html.includes('href="#post-hello-world"'));
  assert.match(post.html, /<table>/);
  const linkedHeading = await compilePost(source("## [A link](/blog)"), "linked");
  assert.doesNotMatch(linkedHeading.html, /<a[^>]*>[^<]*<a/);
  assert.match(linkedHeading.html, /aria-label="Link to this section"/);
  assert.match(post.html, /hljs-keyword/);
  assert.ok(post.readingMinutes >= 1);
});

test("static MDX Callout renders, while expressions, imports and arbitrary JSX fail", async () => {
  const post = await compilePost(
    source("<Callout>\n\nA **useful** note.\n\n</Callout>"),
    "mdx",
    true,
  );
  assert.match(post.html, /<div class="callout callout-note">/);
  assert.match(post.html, /<strong>useful<\/strong>/);
  const titled = await compilePost(
    source('<Callout title="Warning" type="warn">A note.<br />More text.</Callout>'),
    "titled",
    true,
  );
  assert.match(titled.html, /data-title="Warning"/);
  assert.match(titled.html, /callout-warn/);
  assert.match(titled.html, /<br>/);
  for (const unsafe of [
    "{process.env.SECRET}",
    "import Thing from './thing'\n\nHello",
    "<script>alert(1)</script>",
    '<Callout onClick="bad">Hello</Callout>',
    "<Callout>{1 + 1}</Callout>",
    "<Callout title={1}>Hello</Callout>",
    "<Callout {...props}>Hello</Callout>",
    '<br onClick="bad" />',
  ]) {
    await assert.rejects(compilePost(source(unsafe), "unsafe", true));
  }
});

test("raw HTML, unsafe URLs and DOM clobbering are blocked", async () => {
  const post = await compilePost(
    source(`<script>alert(1)</script>

<img src=x onerror=alert(1)>

[Unsafe](javascript:alert%281%29)

## location
`),
    "safe",
  );
  assert.doesNotMatch(post.html, /<script|onerror|javascript:/i);
  assert.match(post.html, /id="post-location"/);
});

test("frontmatter rejects invalid types, dates, aliases and missing required fields", async () => {
  for (const mutation of [
    frontmatter.replace("2026-11-01", "2026-02-30"),
    frontmatter.replace("author: Test Author", ""),
    frontmatter.replace("tags: [TypeScript, Testing]", "tags: Testing"),
    frontmatter.replace("tags:", 'draft: "false"\ntags:'),
    frontmatter.replace("tags:", "updated: 2025-01-01\ntags:"),
    frontmatter.replace("author: Test Author", "author: &author Test Author\nsummary: *author"),
  ])
    await assert.rejects(compilePost(mutation + "Body", "invalid"));
  assert.throws(() => validateMetadata(null));
  await assert.rejects(compilePost("No frontmatter", "invalid"));
});

test("reading time uses content length, including code", async () => {
  const post = await compilePost(source("word ".repeat(500)), "long");
  assert.equal(post.readingMinutes, 3);
});

test("loader sorts posts, hides production drafts, and rejects colliding slugs", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "portfolio-content-"));
  try {
    await writeFile(path.join(directory, "First Post.md"), source("## First"));
    await writeFile(
      path.join(directory, "newer.mdx"),
      source("## Newer").replace("2026-11-01", "2026-11-20"),
    );
    await writeFile(path.join(directory, "draft.md"), source("## Draft", true));
    const publicPosts = await loadPosts(directory, false);
    assert.deepEqual(
      publicPosts.map((post) => post.slug),
      ["newer", "first-post"],
    );
    assert.equal((await loadPosts(directory, true)).length, 3);
    await writeFile(path.join(directory, "First Post.mdx"), source("Collision"));
    await assert.rejects(loadPosts(directory, false), /Duplicate/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("production preview requires an explicit server setting", () => {
  assert.equal(includeDrafts({ NODE_ENV: "production" }), false);
  assert.equal(includeDrafts({ NODE_ENV: "production", CONTENT_PREVIEW: "true" }), true);
  assert.equal(includeDrafts({ NODE_ENV: "development" }), true);
});

test("imported corpus has valid metadata, heading links, images, and article links", async () => {
  const posts = await loadPosts(undefined, false);
  assert.equal(posts.length, 7);
  for (const post of posts) {
    assert.equal(post.sample, false);
    assert.ok(post.tags.length);
    assert.ok(post.toc.length);
    for (const [, source] of post.html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
      assert.ok(source.startsWith("/"));
      await access(path.join(process.cwd(), "public", source));
    }
    for (const [, slug] of post.html.matchAll(/href="\/blog\/([^"#?]+)"/g)) {
      assert.ok(
        posts.some((entry) => entry.slug === slug),
        `Missing linked post: ${slug}`,
      );
    }
    assert.ok(post.html.length);
    for (const heading of post.toc) assert.ok(post.html.includes(`id="${heading.id}"`));
  }
});

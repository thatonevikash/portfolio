import GithubSlugger from "github-slugger";
import { toString } from "mdast-util-to-string";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import rehypeHighlight from "rehype-highlight";
import rehypeSanitize, { defaultSchema, type Options as SanitizeOptions } from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import { parseDocument } from "yaml";

import type { Element } from "hast";
import type { Root, Heading } from "mdast";

export interface PostMetadata {
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  tags: string[];
  category: string;
  draft: boolean;
  summary: string;
  sample: boolean;
}
export interface TocEntry {
  id: string;
  title: string;
  depth: number;
}
export interface Post extends PostMetadata {
  slug: string;
  readingMinutes: number;
  html: string;
  toc: TocEntry[];
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function text(value: unknown, field: string): string {
  if (typeof value !== "string" || !value.trim())
    throw new Error(`Frontmatter: ${field} must be a non-empty string`);
  return value.trim();
}
function date(value: unknown, field: string): string {
  const result = text(value, field);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(result) || new Date(result).toISOString().slice(0, 10) !== result)
    throw new Error(`Frontmatter: ${field} must be a valid YYYY-MM-DD date`);
  return result;
}
export function validateMetadata(value: unknown): PostMetadata {
  if (!record(value)) throw new Error("Frontmatter must be a YAML mapping");
  for (const field of ["draft", "sample"]) {
    if (value[field] !== undefined && typeof value[field] !== "boolean")
      throw new Error(`Frontmatter: ${field} must be boolean`);
  }
  if (
    value.tags !== undefined &&
    (!Array.isArray(value.tags) ||
      !value.tags.every((tag) => typeof tag === "string" && tag.trim()))
  )
    throw new Error("Frontmatter: tags must be a list of non-empty strings");
  const description = text(value.description, "description");
  const published = date(value.date, "date");
  const updated = value.updated === undefined ? undefined : date(value.updated, "updated");
  if (updated && updated < published) throw new Error("Frontmatter: updated cannot precede date");
  return {
    title: text(value.title, "title"),
    description,
    date: published,
    updated,
    author: text(value.author, "author"),
    tags: [...new Set(((value.tags as string[] | undefined) ?? []).map((tag) => tag.trim()))],
    category: value.category === undefined ? "Engineering" : text(value.category, "category"),
    draft: value.draft === true,
    summary: value.summary === undefined ? description : text(value.summary, "summary"),
    sample: value.sample === true,
  };
}

const schema: SanitizeOptions = {
  ...defaultSchema,
  // Prefix IDs to prevent DOM clobbering. TOC links use the same prefix.
  clobberPrefix: "post-",
  attributes: {
    ...defaultSchema.attributes,
    div: [
      ...(defaultSchema.attributes?.div ?? []),
      ["className", "callout", "callout-note", "callout-warn", "callout-idea"],
      "dataTitle",
    ],
    code: [...(defaultSchema.attributes?.code ?? []), ["className", /^language-./]],
  },
};

export async function compilePost(source: string, slug: string, mdx = false): Promise<Post> {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source.replace(/^\uFEFF/, ""));
  if (!match) throw new Error(`${slug}: missing YAML frontmatter`);
  const document = parseDocument(match[1], { uniqueKeys: true });
  if (document.errors.length) throw new Error(`${slug}: ${document.errors[0].message}`);
  const metadata = validateMetadata(document.toJS({ maxAliasCount: 0 }));
  const body = source.replace(/^\uFEFF/, "").slice(match[0].length);
  const toc: TocEntry[] = [];
  const slugger = new GithubSlugger();
  let words = 0;
  const parser = unified().use(remarkParse).use(remarkGfm);
  if (mdx) parser.use(remarkMdx);
  const result = await parser
    .use(() => (tree: Root) => {
      visit(tree, (node) => {
        if (["mdxjsEsm", "mdxFlowExpression", "mdxTextExpression"].includes(node.type))
          throw new Error(
            `${slug}: executable MDX is disabled; use Markdown or static Callout components`,
          );
        if (node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") {
          // Map only known static components; never evaluate JSX or expressions.
          const element = node as unknown as {
            name: string;
            attributes: { type: string; name?: string; value?: unknown }[];
            data?: object;
          };
          if (element.name === "br" && element.attributes.length === 0) {
            element.data = { hName: "br" };
          } else if (element.name === "Callout") {
            const attributes = new Map<string, string>();
            for (const attribute of element.attributes) {
              if (
                attribute.type !== "mdxJsxAttribute" ||
                !["title", "type"].includes(attribute.name ?? "") ||
                typeof attribute.value !== "string" ||
                attributes.has(attribute.name!)
              )
                throw new Error(`${slug}: Callout accepts only static title and type attributes`);
              attributes.set(attribute.name!, attribute.value);
            }
            const type = attributes.get("type") ?? "note";
            if (!["note", "warn", "idea"].includes(type))
              throw new Error(`${slug}: unsupported Callout type`);
            element.data = {
              hName: "div",
              hProperties: {
                className: ["callout", `callout-${type}`],
                ...(attributes.has("title") ? { dataTitle: attributes.get("title") } : {}),
              },
            };
          } else {
            throw new Error(
              `${slug}: only static Callout and attribute-free br components are supported`,
            );
          }
        }
        if (node.type === "heading") {
          const heading = node as Heading;
          const title = toString(heading);
          const id = slugger.slug(title) || slugger.slug("section");
          heading.data = { ...heading.data, hProperties: { id } };
          toc.push({ id: `post-${id}`, title, depth: heading.depth });
        }
      });
      words = toString(tree).split(/\s+/).filter(Boolean).length;
    })
    .use(remarkRehype)
    .use(rehypeSanitize, schema)
    // Highlight only sanitized text; no raw HTML or expressions reach this step.
    .use(rehypeHighlight, { detect: false, ignoreMissing: true })
    .use(() => (tree) => {
      visit(tree, "element", (node: Element) => {
        if (
          node.tagName === "a" &&
          typeof node.properties.href === "string" &&
          toc.some((heading) => node.properties.href === `#${heading.id.slice(5)}`)
        )
          node.properties.href = `#post-${node.properties.href.slice(1)}`;
        if (/^h[1-6]$/.test(node.tagName) && typeof node.properties.id === "string") {
          node.children.push({
            type: "element",
            tagName: "a",
            properties: {
              href: `#${node.properties.id}`,
              className: ["heading-link"],
              ariaLabel: "Link to this section",
            },
            children: [{ type: "text", value: "#" }],
          });
        }
      });
    })
    .use(rehypeStringify)
    .process(body);
  return {
    ...metadata,
    slug,
    readingMinutes: Math.max(1, Math.ceil(words / 220)),
    html: String(result),
    toc,
  };
}

export function includeDrafts(
  environment: { NODE_ENV?: string; CONTENT_PREVIEW?: string } = process.env,
): boolean {
  return environment.NODE_ENV !== "production" || environment.CONTENT_PREVIEW === "true";
}

// Content files are explicitly included by outputFileTracingIncludes in next.config.ts.
// Ignore the injectable test path during tracing to avoid bundling the whole repository.
export async function loadPosts(
  directory = path.join(process.cwd(), "content/blog"),
  preview = includeDrafts(),
): Promise<Post[]> {
  const entries = (await readdir(/* turbopackIgnore: true */ directory))
    .filter((file) => /\.mdx?$/.test(file))
    .sort();
  const seen = new Set<string>();
  const posts = await Promise.all(
    entries.map(async (file) => {
      const slug = new GithubSlugger().slug(file.replace(/\.mdx?$/, ""));
      if (!slug || seen.has(slug)) throw new Error(`Duplicate or empty blog slug: ${file}`);
      seen.add(slug);
      try {
        return await compilePost(
          await readFile(
            /* turbopackIgnore: true */ path.join(/* turbopackIgnore: true */ directory, file),
            "utf8",
          ),
          slug,
          file.endsWith(".mdx"),
        );
      } catch (error) {
        throw new Error(`${file}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }),
  );
  return posts
    .filter((post) => preview || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

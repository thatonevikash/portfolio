import type { Metadata } from "next";
import Link from "next/link";

import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Engineering notes on frontend architecture, developer tools, and building with intention.",
};
export default async function Blog({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string; category?: string }>;
}) {
  const { tag, category } = await searchParams;
  const posts = await getPosts();
  const tags = [...new Set(posts.flatMap((post) => post.tags))].sort();
  const categories = [...new Set(posts.map((post) => post.category))].sort();
  const filtered = posts.filter(
    (post) => (!tag || post.tags.includes(tag)) && (!category || post.category === category),
  );
  const url = (nextTag?: string, nextCategory?: string) => {
    const params = new URLSearchParams();
    if (nextTag) params.set("tag", nextTag);
    if (nextCategory) params.set("category", nextCategory);
    return `/blog${params.size ? `?${params}` : ""}`;
  };
  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">NOTES FROM THE WORKBENCH</p>
        <h1>
          Writing things down<span className="accent">.</span>
        </h1>
        <p>
          Decisions, tradeoffs, and small discoveries from building software.
          <br />A notebook for the things worth remembering.
        </p>
      </header>
      <div className="blog-layout">
        <aside className="filter-panel">
          <h2>Browse topics</h2>
          <nav className="filter-links" aria-label="Filter articles by tag">
            <Link href={url(undefined, category)} aria-current={!tag ? "page" : undefined}>
              All topics
            </Link>
            {tags.map((value) => (
              <Link
                key={value}
                href={url(value, category)}
                aria-current={tag === value ? "page" : undefined}
              >
                {value}
              </Link>
            ))}
          </nav>
          <h2>Categories</h2>
          <nav className="filter-links" aria-label="Filter articles by category">
            <Link href={url(tag)} aria-current={!category ? "page" : undefined}>
              All categories
            </Link>
            {categories.map((value) => (
              <Link
                key={value}
                href={url(tag, value)}
                aria-current={category === value ? "page" : undefined}
              >
                {value}
              </Link>
            ))}
          </nav>
        </aside>
        <section aria-label="Articles">
          <div className="row spread listing-heading">
            <span className="mono muted">
              {filtered.length} {filtered.length === 1 ? "article" : "articles"}
            </span>
            {(tag || category) && <Link href="/blog">Clear filters</Link>}
          </div>
          {filtered.map((post) => (
            <article className="blog-card" key={post.slug}>
              <div className="row spread">
                <span className="mono muted">
                  <time dateTime={post.date}>{post.date}</time> · {post.readingMinutes} min read
                </span>
                {post.draft && <span className="badge">Draft preview</span>}
              </div>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.summary}</p>
              <div className="tags">
                {post.tags.map((value) => (
                  <Link className="tag" key={value} href={url(value, category)}>
                    {value}
                  </Link>
                ))}
              </div>
              <p className="byline">
                By {post.author} · {post.category}
              </p>
            </article>
          ))}
          {!filtered.length && (
            <div className="empty-state">
              <h2>No articles here yet</h2>
              <p>Try another topic or clear the filters.</p>
              <Link href="/blog">Show all articles</Link>
            </div>
          )}
        </section>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getPost, getPosts } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return post
    ? {
        title: post.title,
        description: post.description,
        robots:
          post.draft || process.env.CONTENT_PREVIEW === "true"
            ? { index: false, follow: false }
            : undefined,
      }
    : {};
}
export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const posts = await getPosts();
  const index = posts.findIndex((item) => item.slug === post.slug);
  const prev = posts[index + 1];
  const next = posts[index - 1];
  return (
    <>
      <Link className="back-link" href="/blog">
        <span aria-hidden="true">&larr;</span> All writing
      </Link>
      <header className="article-heading">
        <p className="eyebrow">
          {post.category} {post.sample ? "/ SAMPLE ARTICLE" : ""}
        </p>
        <h1>{post.title}</h1>
        <p className="article-description">{post.description}</p>
        <div className="article-meta">
          <span>By {post.author}</span>
          <time dateTime={post.date}>{post.date}</time>
          <span>{post.readingMinutes} min read</span>
          {post.updated && (
            <span>
              Updated <time dateTime={post.updated}>{post.updated}</time>
            </span>
          )}
        </div>
        <div className="tags">
          {post.tags.map((tag) => (
            <Link className="tag" href={`/blog?tag=${encodeURIComponent(tag)}`} key={tag}>
              {tag}
            </Link>
          ))}
        </div>
      </header>
      {post.draft && (
        <div className="notice">
          Draft preview. This article is excluded from normal production builds.
        </div>
      )}
      <div className="reader-layout">
        <article className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        <aside className="toc">
          <nav aria-label="On this page">
            <p className="eyebrow">ON THIS PAGE</p>
            {post.toc.map((heading) => (
              <a
                key={heading.id}
                href={`#${heading.id}`}
                style={{ paddingLeft: `${Math.max(0, heading.depth - 2) * 12}px` }}
              >
                {heading.title}
              </a>
            ))}
          </nav>
        </aside>
      </div>
      <nav className="post-pagination" aria-label="Article navigation">
        <div>
          {prev && (
            <Link href={`/blog/${prev.slug}`}>
              <span className="mono muted">Previous</span>
              <strong>{prev.title}</strong>
            </Link>
          )}
        </div>
        <div>
          {next && (
            <Link href={`/blog/${next.slug}`}>
              <span className="mono muted">Next</span>
              <strong>{next.title}</strong>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}

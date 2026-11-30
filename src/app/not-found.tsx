import Link from "next/link";
export default function NotFound() {
  return (
    <section className="empty-state">
      <p className="eyebrow">404 / NOT FOUND</p>
      <h1>This page isn’t here.</h1>
      <p>The link may have moved, or the article may not be published yet.</p>
      <Link className="button" href="/blog">
        Browse the writing
      </Link>
    </section>
  );
}

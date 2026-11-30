import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Coming soon: interactive experiments, frontend sandboxes, and developer tool prototypes.",
};
export default function Playground() {
  return (
    <section className="playground">
      <h1>
        Good things take a little tinkering<span className="accent">.</span>
      </h1>
      <p className="coming-soon">Coming Soon</p>
      <p className="playground-description">
        A space for interactive experiments, frontend sandboxes, and small developer tools. Planned
        explorations include state visualizers, layout experiments, and CLI prototypes.
      </p>
      <div className="actions">
        <Link className="button primary" href="/cluster">
          Explore the cluster
        </Link>
        <Link className="button" href="/">
          Back to overview
        </Link>
      </div>
      <p className="mono muted">No launch date yet. Just room for the next idea.</p>
    </section>
  );
}

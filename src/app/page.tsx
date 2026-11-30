import Link from "next/link";

import { getPosts } from "@/lib/content";

import { ProjectCard } from "@/components/project-card";

import { clusterProjects } from "@/data/cluster-projects";

import { ArrowUpRight, BookOpen, FileText } from "lucide-react";

export default async function Home() {
  const posts = (await getPosts()).slice(0, 2);
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">ENGINEER / BUILDER / OPEN SOURCE</p>
          <h1>
            I build the tools <br /> I wish already existed<span className="accent">.</span>
          </h1>
          <p className="hero-description">
            I’m Vikash Kumar, co-founder of Quizforces.
            <br /> I spend my days building web apps, tinkering with dev tools, and writing down
            what I learn.
          </p>
          <div className="actions">
            <Link className="button primary" href="/cluster">
              Explore
            </Link>
            <Link className="button" href="/blog">
              <BookOpen size={14} strokeWidth={1.75} className="icon" aria-hidden="true" />
              Read the notes
            </Link>
          </div>
          <p className="location mono">Based in Jamshedpur, India · Building since April 2023</p>
        </div>
        <aside className="readme">
          <div className="panel-heading mono">
            <FileText size={14} strokeWidth={1.75} className="icon" aria-hidden="true" />
            README.md
          </div>
          <div className="readme-body">
            <p className="mono muted"># a little about me</p>
            <h2>Practical problems. Thoughtful solutions.</h2>
            <p>
              Most days: Next.js, React, and TypeScript. <br /> On the side: open-source CLIs that
              make the everyday work a little easier.
            </p>
            <div className="readme-line">
              <span className="mono muted">focus</span>
              <span>Web Architecture</span>
            </div>
            <div className="readme-line">
              <span className="mono muted">approach</span>
              <span>Build. Learn. Iterate.</span>
            </div>
          </div>
        </aside>
      </section>
      <section className="section">
        <div className="section-title">
          <div>
            <p className="eyebrow">THE WORK</p>
            <h2>Engineering, out in the open</h2>
          </div>
        </div>
        <div className="work-grid">
          <div>
            <h3>Product engineering</h3>
            <p>
              I’m building Quizforces, an interactive teaching platform. I spend my time wrestling with frontend state, crafting editing experiences, and sweating the details that make a product feel effortless.
            </p>
          </div>
          <div>
            <h3>Tools for the workflow</h3>
            <p>
              Open-source work includes create-next-mui, caselyjs, and nova: explorations in
              scaffolding, codebase migrations, and terminal workflows.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="section-title">
          <div>
            <p className="eyebrow">FEATURED PROJECTS</p>
            <h2>From the cluster</h2>
          </div>
          <Link href="/cluster">View directory</Link>
        </div>
        <p className="section-note">
          Open-source tools for GitHub profiles and everyday development workflows.
        </p>
        <div className="project-grid">
          {clusterProjects
            .filter((project) => project.featured)
            .map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
        </div>
      </section>
      <section className="section">
        <div className="section-title">
          <div>
            <p className="eyebrow">FIELD NOTES</p>
            <h2>Writing things down</h2>
          </div>
          <Link href="/blog">All writing</Link>
        </div>
        <div className="post-list">
          {posts.map((post) => (
            <Link className="post-row" key={post.slug} href={`/blog/${post.slug}`}>
              <div>
                <span className="mono muted">
                  {post.tags[0]}
                  {post.sample ? " · Sample article" : ""}
                </span>
                <h3>{post.title}</h3>
                <p>{post.description}</p>
              </div>
              <span className="post-date mono">
                {post.date} · {post.readingMinutes} min read
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="callout-banner">
        <div>
          <p className="eyebrow">ON THE HORIZON</p>
          <h2>A space to try things.</h2>
          <p>Interactive experiments and small sandboxes are coming to the playground.</p>
        </div>
        <Link className="button" href="/playground">
          Visit playground
          <ArrowUpRight size={14} strokeWidth={1.75} className="icon" aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}

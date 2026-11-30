import type { Metadata } from "next";

import { ProjectCard } from "@/components/project-card";

import { clusterProjects } from "@/data/cluster-projects";

export const metadata: Metadata = {
  title: "Cluster",
  description: "Open-source developer tools and experiments by Vikash Kumar.",
};
export default function Cluster() {
  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">TOOLS / OPEN SOURCE / EXPERIMENTS</p>
        <h1>
          The cluster<span className="accent">.</span>
        </h1>
        <p>
          Developer tools and experiments I’m building. Explore the projects and their source on
          GitHub.
        </p>
      </header>
      <section className="section compact">
        <div className="section-title">
          <h2>Pinned / featured</h2>
          <span className="mono muted">Curated highlights</span>
        </div>
        <div className="project-grid">
          {clusterProjects
            .filter((project) => project.featured)
            .map((project) => (
              <ProjectCard project={project} key={project.id} />
            ))}
        </div>
      </section>
      <section className="section compact">
        <div className="section-title">
          <h2>More projects</h2>
          <span className="mono muted">Tools & experiments</span>
        </div>
        <div className="project-grid">
          {clusterProjects
            .filter((project) => !project.featured)
            .map((project) => (
              <ProjectCard project={project} key={project.id} />
            ))}
        </div>
      </section>
    </>
  );
}

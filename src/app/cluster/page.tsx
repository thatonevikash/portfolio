import type { Metadata } from "next";

import { ProjectCard } from "@/components/project-card";

import { clusterProjects } from "@/data/cluster-projects";

export const metadata: Metadata = {
  title: "Cluster",
  description: "A curated directory of project ideas, developer tools, and experiments.",
};
export default function Cluster() {
  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">A SMALL CONSTELLATION OF IDEAS</p>
        <h1>
          The cluster<span className="accent">.</span>
        </h1>
        <p>
          Tools, applications, and experiments worth exploring.
          <br />A home for the work in motion.
        </p>
      </header>
      <div className="notice">
        Sample directory · Names, descriptions, and statuses below are illustrative. Repository and
        demo links are pending; no popularity metrics are implied.
      </div>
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
          <h2>In the workshop</h2>
          <span className="mono muted">Exploring & planned</span>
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

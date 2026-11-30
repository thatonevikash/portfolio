import type { ClusterProject } from "@/data/cluster-projects";

import { CodeXml, FileText, LayoutGrid, Terminal, type LucideIcon } from "lucide-react";

const projectIcons: Record<string, LucideIcon> = {
  "gh-spotlight": LayoutGrid,
  nova: Terminal,
  caselyjs: FileText,
  "create-next-mui": CodeXml,
};

export function ProjectCard({ project }: { project: ClusterProject }) {
  const ProjectIcon = projectIcons[project.id] ?? CodeXml;
  return (
    <article className="project-card" id={project.id}>
      <div className="row spread">
        <span className="project-category muted">{project.category}</span>
        <span className={`badge ${project.status === "Active" ? "success" : ""}`}>
          {project.status}
        </span>
      </div>
      <h3>
        <span className="muted" aria-hidden="true">
          <ProjectIcon size={16} strokeWidth={1.75} className="icon" aria-hidden="true" />
        </span>
        {project.name}
      </h3>
      <p>{project.summary}</p>
      <div className="tags">
        {project.stack.map((tech) => (
          <span className="tag" key={tech}>
            {tech}
          </span>
        ))}
      </div>
      <div className="project-links">
        {project.repository ? (
          <a
            href={project.repository}
            rel="noreferrer"
            aria-label={`View ${project.name} on GitHub`}
          >
            View on GitHub
          </a>
        ) : (
          <span>Repository pending</span>
        )}
        {project.website && (
          <>
            <span aria-hidden="true">&#183;</span>
            <a href={project.website} rel="noreferrer" aria-label={`Visit ${project.name} website`}>
              Visit website
            </a>
          </>
        )}
      </div>
    </article>
  );
}

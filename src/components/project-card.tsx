import type { ClusterProject } from "@/data/cluster-projects";

export function ProjectCard({ project }: { project: ClusterProject }) {
  return (
    <article className="project-card">
      <div className="row spread">
        <span className="mono muted">{project.category}</span>
        <span className={`badge ${project.status === "Active" ? "success" : ""}`}>
          {project.status}
        </span>
      </div>
      <h3>
        <span className="muted" aria-hidden="true">
          [ ]{" "}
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
          <a href={project.repository} rel="noreferrer">
            Repository
          </a>
        ) : (
          <span>Repository pending</span>
        )}
        <span aria-hidden="true">&#183;</span>
        {project.demo ? (
          <a href={project.demo} rel="noreferrer">
            Demo
          </a>
        ) : (
          <span>Demo pending</span>
        )}
        <span className="sample-label">Sample</span>
      </div>
    </article>
  );
}

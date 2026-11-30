export interface ClusterProject {
  id: string;
  name: string;
  summary: string;
  status: "Active" | "Exploring" | "Planned";
  category: "Developer tools" | "Web applications" | "Experiments";
  stack: readonly string[];
  featured: boolean;
  repository: `https://${string}` | null;
  demo: `https://${string}` | null;
  sample: true;
}

// Illustrative ideas, not claims about shipped products or popularity.
export const clusterProjects = [
  {
    id: "workspace-kit",
    name: "workspace-kit",
    summary:
      "A small CLI concept for repeatable project setup, with readable defaults and fewer manual steps.",
    status: "Active",
    category: "Developer tools",
    stack: ["TypeScript", "Node.js", "CLI"],
    featured: true,
    repository: null,
    demo: null,
    sample: true,
  },
  {
    id: "fieldnotes",
    name: "fieldnotes",
    summary:
      "A file-first engineering notebook exploring searchable Markdown, useful tags, and a quiet reading experience.",
    status: "Active",
    category: "Web applications",
    stack: ["Next.js", "Markdown", "CSS"],
    featured: true,
    repository: null,
    demo: null,
    sample: true,
  },
  {
    id: "state-lab",
    name: "state-lab",
    summary:
      "An interactive sketchbook for understanding state transitions and the tradeoffs behind frontend architecture.",
    status: "Exploring",
    category: "Experiments",
    stack: ["React", "TypeScript"],
    featured: false,
    repository: null,
    demo: null,
    sample: true,
  },
  {
    id: "patch-review",
    name: "patch-review",
    summary:
      "A proposed local tool for annotating code changes and collecting the context behind a decision.",
    status: "Planned",
    category: "Developer tools",
    stack: ["Git", "Node.js"],
    featured: false,
    repository: null,
    demo: null,
    sample: true,
  },
] as const satisfies readonly ClusterProject[];

export interface ClusterProject {
  id: string;
  name: string;
  summary: string;
  status: "Active" | "Exploring" | "Planned";
  category: "Developer tools" | "Web applications" | "Experiments";
  stack: readonly string[];
  featured: boolean;
  repository: `https://${string}` | null;
  website?: `https://${string}` | null;
}

export const clusterProjects = [
  {
    id: 'gh-spotlight',
    name: 'gh-spotlight',
    summary: `Generate GitHub profile and statistics cards as crisp, 1200 × 640 PNGs, or 1200 × 880 with streak stats enabled.`,
    category: 'Developer tools',
    repository: 'https://github.com/thatonevikash/gh-spotlight',
    website: 'https://gh-spotlight.vercel.app/',
    stack: ['TypeScript', 'NextJs', 'GitHub API'],
    status: 'Active',
    featured: true,
  },
  {
    id: 'nova',
    name: 'nova',
    summary: `Nova is an AI-powered terminal assistant that turns plain-language development requests into commands and runs them sequentially in your current shell.`,
    category: 'Experiments',
    repository: 'https://github.com/thatonevikash/nova',
    stack: ['NodeJs', 'Google Gemini API Key'],
    status: 'Active',
    featured: true,
  },
  {
    id: 'caselyjs',
    name: 'caselyjs',
    summary: `caselyjs is a high-performance TypeScript-powered CLI and programmatic utility designed to rename files and directories across your entire codebase using consistent naming conventions.`,
    category: 'Developer tools',
    repository: 'https://github.com/thatonevikash/caselyjs',
    stack: ['NodeJs', 'TypeScript'],
    status: 'Active',
    featured: false,
  },
  {
    id: 'create-next-mui',
    name: 'create-next-mui',
    summary: `The fastest way to scaffold Next.js + Material UI applications. Skip repetitive setup and start building with a production-ready foundation in seconds.`,
    category: 'Experiments',
    repository: 'https://github.com/thatonevikash/create-next-mui',
    website: 'https://create-next-mui.vercel.app/',
    stack: ['NodeJs', 'TypeScript'],
    status: 'Active',
    featured: false,
  },

  
] as const satisfies readonly ClusterProject[];

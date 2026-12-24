import { caseStudies, Project } from './data/projects';

export type Route = { kind: 'home' } | { kind: 'project'; project: Project };

/** Tiny static router: the site has a home page and one page per case study. */
export const resolveRoute = (path: string): Route => {
  const match = path.match(/^\/projects\/([^/]+)\/?$/);
  if (match) {
    const project = caseStudies.find((p) => p.slug === match[1]);
    if (project) return { kind: 'project', project };
  }
  return { kind: 'home' };
};

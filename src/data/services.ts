export interface Service {
  title: string;
  description: string;
  /** Icon key resolved in Services.tsx. */
  icon: 'performance' | 'database' | 'features' | 'api' | 'ai' | 'cloud';
}

/** Mirrors the "How I can help" list on LinkedIn — keep the two in step. */
export const services: Service[] = [
  {
    title: 'Rails Performance',
    description:
      'Slow pages, N+1 queries, background jobs piling up. I profile the app, fix the real bottlenecks, add Redis caching where it pays off, and set up CloudWatch alarms so regressions surface early.',
    icon: 'performance',
  },
  {
    title: 'PostgreSQL & MySQL',
    description:
      'Schema design, indexing and query optimisation for data that has outgrown its first design. I also plan and run large data migrations — one of mine went from ~30 days to 4–5 hours.',
    icon: 'database',
  },
  {
    title: 'Rails 7 & 8 Features',
    description:
      'Product features built end to end with Hotwire, Stimulus and Tailwind, or React and TypeScript where the product needs it. Framework upgrades included, such as Rails 7 → 8.',
    icon: 'features',
  },
  {
    title: 'APIs & Integrations',
    description:
      'REST APIs for web and mobile clients, documented with Swagger, plus third-party integrations such as Plaid, e-signature providers and identity verification.',
    icon: 'api',
  },
  {
    title: 'AI Features for Rails',
    description:
      'LLM features that fit into the product you already have: document extraction, prompt pipelines managed through Portkey, and review steps that keep a human in control of the output.',
    icon: 'ai',
  },
  {
    title: 'Kubernetes & AWS',
    description:
      'Deploying and running Rails apps on Kubernetes, AWS and Hetzner, with monitoring and alerting in place so the team knows about problems before users do.',
    icon: 'cloud',
  },
];

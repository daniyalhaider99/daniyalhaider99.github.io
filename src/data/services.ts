export interface Service {
  title: string;
  description: string;
  /** Icon key resolved in Services.tsx. */
  icon: 'performance' | 'database' | 'features' | 'api' | 'ai' | 'cloud';
}

export const services: Service[] = [
  {
    title: 'Rails Performance',
    description:
      'Finding out why pages or jobs are slow and fixing it: N+1 queries, missing indexes, background jobs that back up, and Redis caching. I also set up CloudWatch alarms so the next slowdown gets noticed.',
    icon: 'performance',
  },
  {
    title: 'PostgreSQL & MySQL',
    description:
      'Schema changes, indexes and query rewrites for tables that have grown past their original design, plus data migrations between systems.',
    icon: 'database',
  },
  {
    title: 'Rails 7 & 8 Features',
    description:
      'New features built with Hotwire and Stimulus, or with React and TypeScript when the product already uses them. I have also worked on a Rails 7 to 8 upgrade.',
    icon: 'features',
  },
  {
    title: 'APIs & Integrations',
    description:
      'REST APIs for web and mobile apps, documented with Swagger. Integrations I have shipped include Plaid, BlueInk e-signatures and Verified sign-up.',
    icon: 'api',
  },
  {
    title: 'AI Features for Rails',
    description:
      'LLM features added to an existing Rails app. For WinAD I built PDF extraction with Unstract and prompt chains in Portkey, with a review step before any data is saved.',
    icon: 'ai',
  },
  {
    title: 'Kubernetes & AWS',
    description:
      'Deploying Rails apps to Kubernetes, AWS and Hetzner, and setting up the monitoring that goes with them.',
    icon: 'cloud',
  },
];

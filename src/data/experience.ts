export interface Role {
  title: string;
  period: string;
}

export interface Experience {
  company: string;
  /** Short context shown under the company name. */
  context: string;
  /** Most recent role first. */
  roles: Role[];
  highlights: string[];
  stack: string[];
}

/** Mirrors the Dec 2026 résumé — update both together. */
export const experience: Experience[] = [
  {
    company: 'Upwork',
    context: 'Freelance · Remote',
    roles: [{ title: 'Freelance Ruby on Rails Engineer', period: 'Nov 2024 – Present' }],
    highlights: [
      'Short, focused engagements for international clients, including a 3–4 week Rails engagement for a US matchmaking platform.',
      'Built the Data Viridian company website in React and TypeScript.',
    ],
    stack: ['Ruby on Rails', 'React', 'TypeScript'],
  },
  {
    company: 'Infinikorn',
    context: 'Remote · US clients',
    roles: [
      { title: 'Senior Software Engineer', period: 'Jan 2026 – Nov 2026' },
      { title: 'Software Engineer', period: 'Feb 2025 – Jan 2026' },
    ],
    highlights: [
      'Led backend delivery across Rails 7 and 8 projects, owning architecture decisions and code reviews.',
      'Eliminated N+1 queries and workflow bottlenecks, and added CloudWatch alarms for early warning.',
      'Built the WinAD AI ingestion pipeline with Unstract and Portkey-managed prompts.',
      'Took part in the Journey Tracker Rails 7 → 8 upgrade and replaced its two legacy UIs with one Tailwind UI.',
    ],
    stack: ['Rails 7 & 8', 'PostgreSQL', 'Kubernetes', 'AWS', 'Hotwire', 'LLM Integration'],
  },
  {
    company: 'Dubizzle Labs',
    context: 'Zameen · OLX · Bayut · Dubizzle',
    roles: [{ title: 'Software Engineer', period: 'Aug 2024 – Nov 2024' }],
    highlights: [
      'Cut a large data migration from ~30 days to 4–5 hours by rewriting it in native SQL.',
      'Built CRM and LMS features in Rails 6 and internal APIs between system components.',
    ],
    stack: ['Rails 6', 'MySQL', 'Elasticsearch', 'AWS'],
  },
  {
    company: 'DevnTech',
    context: 'Lahore, Pakistan',
    roles: [
      { title: 'Software Engineer', period: 'Jul 2023 – Jul 2024' },
      { title: 'Associate Software Engineer', period: 'Jul 2022 – Jul 2023' },
    ],
    highlights: [
      'Built a Campus Management System and REST APIs for mobile apps, documented with Swagger.',
      'Added Redis caching, deployed on AWS and Hetzner, and ran code reviews and technical interviews.',
      'Started on Rails and PostgreSQL APIs, microservices and RSpec test suites.',
    ],
    stack: ['Rails', 'MySQL', 'PostgreSQL', 'Redis', 'RSpec', 'Swagger'],
  },
];

export interface SkillGroup {
  category: string;
  /** Icon key resolved in Skills.tsx. */
  icon: 'backend' | 'ai' | 'database' | 'frontend' | 'cloud' | 'testing' | 'tools' | 'leadership';
  skills: string[];
}

/**
 * The headline strip — what someone reads if they only scan for five seconds.
 * Ordered to lead with the differentiators, not the table stakes.
 */
export const featuredSkills: string[] = [
  'Ruby on Rails',
  'Ruby',
  'PostgreSQL',
  'Redis',
  'Sidekiq',
  'REST APIs',
  'OpenAI',
  'Claude',
  'Portkey',
  'RAG',
  'Prompt Engineering',
  'N+1 & Query Optimization',
  'Kubernetes',
  'AWS',
  'Hotwire',
  'RSpec',
  'New Relic',
  'Performance Optimization',
  'Technical Leadership',
];

/**
 * Order matters: AI leads because it is the differentiator against other Rails
 * engineers. Table-stakes items (debugging, pull requests, merge conflicts,
 * Slack) are deliberately omitted — listing them reads as junior.
 */
export const skillGroups: SkillGroup[] = [
  {
    category: 'AI & LLM Engineering',
    icon: 'ai',
    skills: [
      'OpenAI API',
      'Claude API',
      'Portkey (LLM Gateway)',
      'Prompt Engineering',
      'Prompt Versioning',
      'Retrieval-Augmented Generation (RAG)',
      'LLM Integration',
      'AI-powered Document Processing (Unstract)',
      'Structured JSON Generation',
      'AI Workflow Automation',
    ],
  },
  {
    category: 'Backend Development',
    icon: 'backend',
    skills: [
      'Ruby',
      'Ruby on Rails (6, 7 & 8)',
      'RESTful APIs',
      'JSON APIs',
      'Microservices',
      'Background Jobs (Sidekiq / GoodJob / Delayed Job)',
      'Swagger / API Docs',
      'Service Objects',
      'Authentication & Authorization',
      'Third-party Integrations',
    ],
  },
  {
    category: 'Databases & Performance',
    icon: 'database',
    skills: [
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Database Design',
      'SQL Query Optimization',
      'Index Optimization',
      'N+1 Elimination',
      'Elasticsearch',
      'Database Migrations',
      'Performance Tuning',
    ],
  },
  {
    category: 'Architecture',
    icon: 'leadership',
    skills: [
      'Backend Architecture',
      'API Design',
      'Scalable System Design',
      'Production Issue Resolution',
      'SDLC',
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: 'cloud',
    skills: ['Kubernetes', 'AWS', 'AWS CloudWatch', 'Hetzner Cloud', 'CI/CD', 'Nginx', 'Linux'],
  },
  {
    category: 'Frontend',
    icon: 'frontend',
    skills: [
      'Hotwire',
      'Turbo',
      'Stimulus.js',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'HTML5 & CSS3',
    ],
  },
  {
    category: 'Testing & Observability',
    icon: 'testing',
    skills: ['RSpec', 'Unit Testing', 'Integration Testing', 'New Relic'],
  },
  {
    category: 'Leadership',
    icon: 'tools',
    skills: [
      'Technical Leadership',
      'Mentoring Junior Developers',
      'Code Reviews',
      'Technical Interviews',
      'Stakeholder Communication',
      'Agile / Scrum',
      'Sprint Planning',
    ],
  },
];

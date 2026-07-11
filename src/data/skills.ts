export interface SkillGroup {
  category: string;
  /** Icon key resolved in Skills.tsx. */
  icon: 'backend' | 'ai' | 'database' | 'frontend' | 'cloud' | 'testing' | 'tools' | 'leadership';
  skills: string[];
}

/**
 * Shown as the headline strip — the things worth reading if someone only
 * scans for five seconds.
 */
export const featuredSkills: string[] = [
  'Ruby on Rails',
  'Ruby',
  'PostgreSQL',
  'Redis',
  'Docker',
  'Kubernetes',
  'AWS',
  'REST APIs',
  'OpenAI',
  'Claude',
  'Portkey',
  'RAG',
  'Prompt Engineering',
  'Hotwire',
  'Turbo',
  'RSpec',
  'Git',
  'New Relic',
  'Performance Optimization',
  'Technical Leadership',
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Backend Development',
    icon: 'backend',
    skills: [
      'Ruby',
      'Ruby on Rails (6, 7 & 8)',
      'RESTful APIs',
      'JSON APIs',
      'Microservices',
      'Background Jobs (Sidekiq / ActiveJob)',
      'Service Objects',
      'MVC Architecture',
      'Authentication & Authorization',
      'API Integrations',
    ],
  },
  {
    category: 'AI & LLMs',
    icon: 'ai',
    skills: [
      'OpenAI API',
      'Claude API',
      'Portkey',
      'Prompt Engineering',
      'Prompt Versioning',
      'Retrieval-Augmented Generation (RAG)',
      'LLM Integration',
      'AI-powered Document Processing',
      'Structured JSON Generation',
      'AI Workflow Automation',
      'Embeddings',
    ],
  },
  {
    category: 'Databases',
    icon: 'database',
    skills: [
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Database Design',
      'SQL Query Optimization',
      'Index Optimization',
      'Database Migrations',
    ],
  },
  {
    category: 'Architecture & Engineering',
    icon: 'leadership',
    skills: [
      'Backend Architecture',
      'API Design',
      'Scalable System Design',
      'Performance Tuning',
      'Third-party Integrations',
      'Production Issue Resolution',
      'SDLC',
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: 'cloud',
    skills: ['Docker', 'Kubernetes', 'AWS', 'Hetzner Cloud', 'CI/CD', 'Nginx', 'Linux'],
  },
  {
    category: 'Frontend',
    icon: 'frontend',
    skills: [
      'Hotwire',
      'Turbo',
      'Stimulus.js',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
  {
    category: 'Testing & Quality',
    icon: 'testing',
    skills: [
      'RSpec',
      'Unit Testing',
      'Integration Testing',
      'Code Reviews',
      'Debugging',
      'Performance Optimization',
    ],
  },
  {
    category: 'Tools & Collaboration',
    icon: 'tools',
    skills: [
      'Git / GitHub / GitLab',
      'Postman',
      'Swagger / OpenAPI',
      'New Relic',
      'Jira / Linear / ClickUp',
      'Claude Code',
      'Cursor',
      'GitHub Copilot',
      'Agile / Scrum',
    ],
  },
];

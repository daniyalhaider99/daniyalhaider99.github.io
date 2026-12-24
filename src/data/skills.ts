export interface SkillGroup {
  category: string;
  /** Icon key resolved in Skills.tsx. */
  icon: 'backend' | 'ai' | 'database' | 'frontend' | 'cloud' | 'testing' | 'tools' | 'leadership';
  skills: string[];
}

/** Only what the résumé backs up. Keep it that way. */
export const skillGroups: SkillGroup[] = [
  {
    category: 'Backend',
    icon: 'backend',
    skills: [
      'Ruby',
      'Ruby on Rails 6, 7, 8',
      'REST APIs',
      'Microservices',
      'Sidekiq',
      'GoodJob',
      'Delayed Job',
      'Swagger',
    ],
  },
  {
    category: 'Databases',
    icon: 'database',
    skills: [
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Elasticsearch',
      'Query optimisation',
      'N+1 fixes',
      'Data migrations',
    ],
  },
  {
    category: 'AI',
    icon: 'ai',
    skills: ['LLM integration', 'Prompt engineering', 'Portkey', 'Unstract', 'Claude Code'],
  },
  {
    category: 'Frontend',
    icon: 'frontend',
    skills: [
      'Hotwire',
      'Stimulus',
      'Tailwind CSS',
      'React',
      'TypeScript',
      'JavaScript',
      'HTML & CSS',
      'Bootstrap',
    ],
  },
  {
    category: 'Infrastructure',
    icon: 'cloud',
    skills: ['Kubernetes', 'AWS', 'CloudWatch', 'Hetzner', 'Git', 'GitHub', 'GitLab'],
  },
  {
    category: 'Testing & Process',
    icon: 'testing',
    skills: ['RSpec', 'Code reviews', 'Technical interviews', 'Linear', 'Jira', 'ClickUp'],
  },
];

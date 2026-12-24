export interface Faq {
  question: string;
  answer: string;
}

/**
 * Written for answer engines as much as for people: each answer opens with a
 * complete, quotable sentence. Rendered on the page and emitted as FAQPage
 * JSON-LD from the same source, so the two never drift apart.
 */
export const faqs: Faq[] = [
  {
    question: 'Who is Daniyal Haider?',
    answer:
      'Daniyal Haider is a Senior Ruby on Rails Engineer based in Lahore, Pakistan, working remotely with European and US teams. Daniyal has 4+ years of production Rails experience and is currently Lead Software Engineer at Tandvacature, a Dutch job platform for dental care.',
  },
  {
    question: 'What does Daniyal Haider specialise in?',
    answer:
      'Daniyal specialises in speeding up and scaling Ruby on Rails apps: eliminating N+1 queries, fixing slow background jobs, and optimising PostgreSQL and MySQL queries and schemas. Daniyal also builds features on Rails 7 and 8 with Hotwire, REST APIs and third-party integrations, Kubernetes and AWS deployments, and LLM features inside existing Rails products.',
  },
  {
    question: 'Is Daniyal Haider available for remote Ruby on Rails contract work?',
    answer:
      'Yes. Daniyal takes on remote Ruby on Rails contract work for SaaS teams. The quickest way to start is the contact form on this site, email, or a message on LinkedIn.',
  },
  {
    question: 'Can AI features be added to an existing Rails app without a rewrite?',
    answer:
      'Yes. At Infinikorn, Daniyal built the WinAD AI ingestion pipeline inside an existing Rails app: Unstract extracts text from uploaded PDFs, Portkey-managed prompts generate preview records, and the data team reviews them before a one-step import.',
  },
  {
    question: 'Which Rails versions and tools does Daniyal Haider work with?',
    answer:
      'Daniyal works with Ruby on Rails 6, 7 and 8, Ruby, PostgreSQL, MySQL, Redis, Sidekiq, GoodJob, Hotwire, Stimulus and RSpec, and deploys on Kubernetes, AWS and Hetzner.',
  },
  {
    question: 'What time zone does Daniyal Haider work in?',
    answer:
      'Daniyal works from Lahore in Pakistan Standard Time (UTC+5) and collaborates remotely with teams in Europe and the US.',
  },
];

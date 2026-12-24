export interface Faq {
  question: string;
  answer: string;
}

/** Rendered on the page and emitted as FAQPage JSON-LD from the same source. */
export const faqs: Faq[] = [
  {
    question: 'Who is Daniyal Haider?',
    answer:
      'I am a Senior Ruby on Rails Engineer from Lahore, Pakistan, with 4+ years of production Rails experience. I am currently Lead Software Engineer at Tandvacature and I take on remote contract work.',
  },
  {
    question: 'What kind of Rails work do you take on?',
    answer:
      'Mostly performance work (N+1 queries, slow background jobs, PostgreSQL and MySQL tuning), new features on Rails 7 and 8, API integrations, and adding LLM features to existing apps.',
  },
  {
    question: 'Are you available for remote contract work?',
    answer:
      'Yes. Send a message through the form below, email me, or reach out on LinkedIn.',
  },
  {
    question: 'Can you add AI features to an existing Rails app?',
    answer:
      'Yes, without rewriting it. On WinAD I added PDF extraction with Unstract and Portkey-managed prompts to an existing Rails app, with a review step before anything is imported.',
  },
  {
    question: 'What time zone do you work in?',
    answer:
      'Pakistan Standard Time (UTC+5). I have worked with teams in Europe and the US.',
  },
];

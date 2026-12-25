export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** Stable key — used for React keys and the expand/collapse state. */
  slug: string;
  name: string;
  /** One-line pitch shown on the collapsed card. */
  description: string;
  /** Logo path in /public. Omit it and the card falls back to a monogram tile. */
  imageUrl?: string;
  /** Screenshot of the live product (960x600) used as the card image. Without one the card shows a logo cover. */
  screenshot?: string;
  /** Optional short label rendered beside the logo, e.g. "EdTech". */
  domain?: string;

  /* --- Optional. The card renders only the fields that are present. ------- */

  problemSolved?: string;
  keyFeatures?: string[];
  /** Rendered as tech badges on the collapsed card face. */
  technologies?: string[];
  architectureHighlights?: string[];
  businessImpact?: string[];
  /** What you personally did — kept distinct from what the product does. */
  contributions?: string[];
  github?: string;
  liveDemo?: string;
  /** Any extra links: case study, App Store, write-up. */
  links?: ProjectLink[];
  gallery?: { src: string; alt: string }[];
}

/**
 * To add a project, add an object here. Only `slug`, `name`, `description`
 * and `imageUrl` are required — supply as much of the rest as you have and the
 * card grows to fit. Projects are listed newest first; keep that order when adding one.
 */
export const projects: Project[] = [
  {
    slug: 'tandvacature',
    name: 'Tandvacature',
    description:
      'Dutch job platform for dental care, where practices post vacancies and candidates get matched to them. I work on the platform at app.tandvacature.nl and rebuilt the public website at tandvacature.nl.',
    imageUrl: '/tandvacature.svg',
    screenshot: '/projects/tandvacature.jpg',
    domain: 'Recruitment',
    technologies: ['Ruby on Rails', 'Next.js', 'AI Search', 'Performance'],
    keyFeatures: [
      'Lists more than 5,500 dental practices and labs in the Netherlands and Belgium, with over 3,000 vacancies.',
      'Practices see a candidate\'s experience before their name.',
    ],
    contributions: [
      'Built the AI search form.',
      'Introduced onboarding for candidates and for practices, and kept adding features to both.',
      'Found the performance bottlenecks, including N+1 queries, and fixed them.',
      'Improved the UI and UX and updated many existing features.',
      'Designed and built a new public website from scratch. It replaced the old WordPress site, and I connected it to the application, which had been separate until then.',
    ],
    links: [{ label: 'tandvacature.nl', href: 'https://tandvacature.nl' }],
  },
  {
    slug: 'tandcursus',
    name: 'TandCursus',
    description:
      'Sales page for an online course for people who want to start working in dental care. I built it inside the job platform\'s website, served on its own URL.',
    imageUrl: '/tandvacature.svg',
    screenshot: '/projects/tandcursus.jpg',
    domain: 'EdTech',
    technologies: ['React', 'TypeScript'],
    keyFeatures: [
      'Sells a self-paced course of 34 modules in two phases, with practice questions and two final tests.',
      'One payment of €200 through Mollie, and signing up creates an account on the job platform.',
      'Students who are certified competent get a guaranteed job interview through the platform.',
    ],
    contributions: [
      'Built the sales page in React and TypeScript inside the existing website codebase, on its own URL.',
    ],
    links: [{ label: 'tandvacature.nl/tandcursus', href: 'https://tandvacature.nl/tandcursus' }],
  },
  {
    slug: 'dentolingo',
    name: 'Dentolingo',
    description: 'A website for learning Dutch dental terms. Still in development.',
    domain: 'EdTech · In development',
  },
  {
    slug: 'journey-tracker',
    name: 'Journey Tracker',
    description:
      'Learner-tracking platform for a network of schools in the US and Pakistan, used by admins, guides, learners and parents for weekly trackers, badge plans, quests and reflections.',
    imageUrl: '/journey-tracker.png',
    screenshot: '/projects/journey-tracker.jpg',
    domain: 'EdTech',
    technologies: ['Rails 8', 'Hotwire', 'Stimulus', 'Import Maps', 'Tailwind CSS', 'GoodJob'],
    contributions: [
      'Took part in the Rails 7 → 8 upgrade.',
      'Replaced two separate UIs (Bootstrap and legacy inline CSS) with a single Tailwind CSS UI.',
      'Moved background jobs from Sidekiq to Delayed Job, and then to GoodJob.',
      'My main project through 2026.',
    ],
  },
  {
    slug: 'planhero',
    name: 'PlanHero',
    description:
      'Event booking platform for multiple US clients: events, groups, seat limits and paid bookings. I led a small team on it and found and fixed its performance gaps in 2026.',
    imageUrl: '/planhero.png',
    screenshot: '/projects/planhero.jpg',
    domain: 'Events SaaS',
    technologies: ['Rails 7', 'Team Lead', 'Performance'],
    keyFeatures: [
      'Organisers create events with time slots, groups and seat limits.',
      'People sign up from a link, without creating an account.',
      'Organisers can take payments and send email and text reminders.',
    ],
    contributions: [
      'Led a small team working on the Rails 7 application.',
      'Found the performance gaps in 2026 and fixed them.',
    ],
  },
  {
    slug: 'snaprent',
    name: 'SnapRent',
    description:
      'Platform where approved users borrow up to $5,000 after a small security deposit, with Plaid bank linking for automatic instalments.',
    imageUrl: '/snaprent.png',
    screenshot: '/projects/snaprent.jpg',
    domain: 'FinTech',
    technologies: ['Rails 7', 'Plaid', 'BlueInk', 'Verified'],
    contributions: [
      'Replaced SignNow with BlueInk for e-signatures.',
      'Integrated Verified for one-click sign-up.',
      'Built admin improvements, such as editing the loan amount before approval.',
    ],
  },
  {
    slug: 'win-ad',
    name: 'WinAD',
    description:
      'An AI-powered ingestion pipeline for a college athletics intelligence platform. It replaced a manual contract-processing workflow with upload, AI extraction, preview and one-step import.',
    imageUrl: '/winad.png',
    screenshot: '/projects/win-ad.jpg',
    domain: 'AI / LLM',
    technologies: ['Ruby on Rails', 'Hotwire', 'Unstract', 'Portkey', 'Prompt Engineering'],
    problemSolved:
      'Contracts arrived through Google Drive or email. The data team parsed each one with AI by hand, assembled the results into a CSV and uploaded it. It was slow and error-prone.',
    keyFeatures: [
      'Users upload a PDF after choosing the school, content type and year.',
      'Unstract extracts the text from the document.',
      'A chain of Portkey-managed prompts turns that text into preview ingestion records.',
      'The data team reviews the previews and imports them in a single step.',
    ],
    architectureHighlights: [
      'Prompts live in Portkey rather than in the codebase, so they can be changed without a deploy.',
      'Nothing is imported until the data team approves the preview.',
    ],
    businessImpact: [
      'Replaced the manual parse-and-CSV routine with one upload and one review step.',
    ],
  },
  {
    slug: 'data-viridian',
    name: 'Data Viridian',
    description:
      'Freelance build of a multi-page company website in React and TypeScript.',
    imageUrl: '/dataviridian.svg',
    screenshot: '/projects/data-viridian.jpg',
    domain: 'Freelance',
    technologies: ['React', 'TypeScript'],
    keyFeatures: [
      'Company website for a data and AI consultancy.',
      'A page for each service: AI strategy, autonomous AI systems, ML systems, analytics and AI product engineering.',
      'Case studies, an about page and a contact page.',
    ],
    contributions: [
      'Built the whole multi-page site in React and TypeScript as a freelance project.',
    ],
    links: [{ label: 'dataviridian.com', href: 'https://dataviridian.com' }],
  },
  {
    slug: 'telesesh',
    name: 'Telesesh',
    description:
      'Therapist session platform with hourly rates and reporting. I improved performance and fixed a reporting bug around historical rates.',
    imageUrl: '/telesesh.svg',
    screenshot: '/projects/telesesh.jpg',
    domain: 'HealthTech',
    technologies: ['Rails 7', 'React'],
    contributions: [
      'Added a rate-history model so past reports keep the rate that applied at the time, instead of recalculating with today\'s rate.',
      'Improved application performance.',
    ],
  },
  {
    slug: 'jarvis',
    name: 'Jarvis',
    description:
      'CRM platform used by several large property and classifieds marketplaces. I built client-requested features and led a large data migration from another host.',
    imageUrl: '/jarvis.svg',
    domain: 'CRM',
    technologies: ['Ruby on Rails 6', 'MySQL', 'Elasticsearch', 'AWS'],
    contributions: [
      'Implemented new client requests as backend features in Rails 6.',
      'Designed and optimised MySQL structures and internal APIs between system components.',
      'Migrated data from another host with the lowest runtime and minimum data loss.',
    ],
    businessImpact: [
      'Cut the migration from ~30 days of execution time to 4–5 hours by rewriting the scripts in native SQL.',
    ],
  },
  {
    slug: 'astria-learning',
    name: 'Astria Learning',
    description:
      'Education suite built on Rails 5 with a modular, plugin-based architecture. Together with my team lead, I created a new Rails plugin for the mobile app API and built all of its endpoints.',
    imageUrl: '/astria.svg',
    screenshot: '/projects/astria-learning.jpg',
    domain: 'EdTech',
    technologies: ['Ruby on Rails 5', 'Rails Plugins', 'REST APIs'],
    architectureHighlights: [
      'Each part of the suite is a separate Rails plugin, so features are added as new plugins.',
    ],
    contributions: [
      'Created a new Rails plugin for the mobile app API, together with my team lead.',
      'Built all of that plugin\'s endpoints.',
    ],
  },
  {
    slug: 'huntwallet',
    name: 'HuntWallet',
    description:
      'Planning and organising tool built for hunters, covering everything from applications to the hunting season in one place.',
    imageUrl: '/hunt_wallet.png',
    screenshot: '/projects/huntwallet.jpg',
    domain: 'Consumer SaaS',
    technologies: ['Ruby on Rails'],
    keyFeatures: [
      'Tracks hunting applications, tags and preference points by state, with fees, deadlines and reminders.',
      'Trips with countdowns and tasks, and gear lists that can be shared with a hunting group.',
      'Shared expenses, a gear inventory and one calendar for every hunt and deadline.',
    ],
    contributions: ['Worked on the Ruby on Rails application.'],
    links: [{ label: 'huntwallet.com', href: 'https://www.huntwallet.com' }],
  },
  {
    slug: 'elocker',
    name: 'Elocker',
    description:
      'Locker management system with hardware integration: real-time locker status, secure access control and configurable lockers.',
    imageUrl: '/elocker.svg',
    screenshot: '/projects/elocker.jpg',
    domain: 'IoT / Hardware',
    technologies: ['Ruby on Rails', 'Hardware Integration'],
    keyFeatures: [
      'Shows the status of every locker in real time.',
      'Controls who can open which locker.',
      'Lockers can be configured by the operator.',
    ],
    contributions: ['Worked on the Ruby on Rails application that talks to the locker hardware.'],
  },
];

/** Projects with enough substance get their own crawlable case-study page. */
export const hasCaseStudy = (p: Project) =>
  Boolean(p.problemSolved || p.keyFeatures?.length || p.contributions?.length || p.businessImpact?.length);

export const caseStudyPath = (slug: string) => `/projects/${slug}/`;

export const caseStudies = projects.filter(hasCaseStudy);

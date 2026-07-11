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
  /** Optional short label rendered beside the logo, e.g. "EdTech". */
  domain?: string;
  /** Pins the project to the front of the grid and gives it a wider card. */
  featured?: boolean;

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
 * To add a project, append an object here. Only `slug`, `name`, `description`
 * and `imageUrl` are required — supply as much of the rest as you have and the
 * card grows to fit. Set `featured: true` to pin it to the front of the grid.
 */
export const projects: Project[] = [
  {
    slug: 'elocker',
    name: 'Elocker',
    description:
      'A comprehensive locker management system with hardware integration. Features include real-time locker status monitoring, secure access control, and customizable locker configurations.',
    imageUrl: '/elocker.svg',
    domain: 'IoT / Hardware',
  },
  {
    slug: 'huntwallet',
    name: 'HuntWallet',
    description:
      'The first planning and organizing tool designed exclusively for hunters. From application to hunting season, and everything in between, HUNTwallet puts all your hunting needs in one place.',
    imageUrl: '/hunt_wallet.png',
    domain: 'Consumer SaaS',
  },
  {
    slug: 'astria-learning',
    name: 'Astria Learning',
    description:
      'An education suite from digital libraries to fully managed online courses, designed to meet the diverse needs of educational institutions of all sizes.',
    imageUrl: '/astria.svg',
    domain: 'EdTech',
  },
  {
    slug: 'jarvis',
    name: 'Jarvis',
    description:
      'Product of Dubizzle Labs providing CRM strategies and solutions for other products like Zameen, OLX, Bayut and Dubizzle.',
    imageUrl: '/jarvis.svg',
    domain: 'CRM Platform',
  },
  {
    slug: 'telesesh',
    name: 'Telesesh',
    description:
      'Online Speech Therapy Helping children build clear communication skills through engaging and effective virtual sessions.',
    imageUrl: '/telesesh.svg',
    domain: 'HealthTech',
  },
  {
    slug: 'win-ad',
    name: 'Win AD',
    description:
      'College athletics intelligence platform by Winthrop Intelligence, trusted by 270+ athletic programs. Aggregates coaching contracts, salaries, and financial data so athletic directors can benchmark and negotiate against the market.',
    domain: 'Sports Analytics',
  },
  {
    slug: 'journey-tracker',
    name: 'Journey Tracker',
    description:
      'The platform powering Acton Academy\'s learner-driven communities. Tracks mastery, effort, and leadership through weekly learner-led goals, skill badges, 360° peer feedback, and a "Hero Bucks" incentive economy. Shipped on iOS and Android.',
    domain: 'EdTech',
  },
  {
    slug: 'snaprent',
    name: 'SnapRent',
    description:
      'A rental platform that removes the upfront cost barrier to moving. Renters finance their security deposit and broker fees through SnapRent and repay in low monthly instalments, turning a large move-in payment back into just rent.',
    domain: 'FinTech / PropTech',
  },
  {
    slug: 'planhero',
    name: 'PlanHero',
    description:
      'Volunteer and signup management for schools, teams, and community groups. Handles scheduling, automated email and text reminders, and payment collection through Stripe.',
    domain: 'Community SaaS',
  },
  {
    slug: 'data-viridian-portal',
    name: 'Data Viridian Portal',
    description:
      'A data portal and reporting website surfacing analytics and insights through a single dashboard interface.',
    domain: 'Data & Reporting',
  },
];

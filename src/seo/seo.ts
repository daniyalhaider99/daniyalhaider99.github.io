/**
 * Everything search engines and answer engines read, generated from the same
 * data files that render the page — so the structured data can never say
 * something the visible site does not.
 */
import { site } from '../data/site';
import { experience } from '../data/experience';
import { faqs } from '../data/faq';
import { caseStudies, caseStudyPath, Project } from '../data/projects';
import { resolveRoute } from '../routes';

const BASE = site.url.replace(/\/$/, '');
const abs = (path: string) => `${BASE}${path}`;
const PERSON_ID = abs('/#person');
const WEBSITE_ID = abs('/#website');
const OG_IMAGE = abs('/og-image.png');

const today = () => new Date().toISOString().slice(0, 10);
/** Full ISO 8601 datetime, e.g. 2026-12-25T10:30:00Z. Google rejects a bare date for dateModified. */
const nowIso = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');

export const routes: string[] = ['/', ...caseStudies.map((p) => caseStudyPath(p.slug))];

/* --- Shared entities ---------------------------------------------------- */

const KNOWS_ABOUT = [
  'Ruby on Rails',
  'Ruby',
  'Rails performance optimization',
  'N+1 query optimization',
  'PostgreSQL',
  'MySQL',
  'Redis',
  'Sidekiq',
  'Hotwire',
  'Stimulus',
  'RSpec',
  'REST API design',
  'Kubernetes',
  'Amazon Web Services',
  'LLM integration',
  'Prompt engineering',
];

const current = experience[0];

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: site.name,
  givenName: 'Daniyal',
  familyName: 'Haider',
  jobTitle: site.role,
  description: `${site.role} based in Lahore, Pakistan. ${site.tagline}`,
  url: abs('/'),
  image: abs('/headshot.jpg'),
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin, site.upwork],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lahore',
    addressCountry: 'PK',
  },
  worksFor: {
    '@type': 'Organization',
    name: current.company,
    ...(current.url ? { url: current.url } : {}),
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Central Punjab',
  },
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Ruby on Rails Engineer',
    skills: KNOWS_ABOUT.join(', '),
  },
  knowsAbout: KNOWS_ABOUT,
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: abs('/'),
  name: `${site.name}, ${site.role}`,
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
};

/* --- Per-route head ---------------------------------------------------- */

type Meta = {
  title: string;
  description: string;
  path: string;
  type: 'profile' | 'article';
  graph: object[];
  preloadHeadshot?: boolean;
};

const homeMeta = (): Meta => {
  const title = `${site.name} | ${site.role}, Rails Performance and AI Features`;
  const description = `${site.name} is a ${site.role} who helps SaaS teams speed up and scale their Rails apps and ship AI features that work. PostgreSQL, Kubernetes, AWS and LLM integration. Remote from Lahore, Pakistan.`;
  return {
    title,
    description,
    path: '/',
    type: 'profile',
    preloadHeadshot: true,
    graph: [
      website,
      person,
      {
        '@type': 'ProfilePage',
        '@id': abs('/#profilepage'),
        url: abs('/'),
        name: title,
        description,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
        about: { '@id': PERSON_ID },
        dateModified: nowIso(),
        hasPart: caseStudies.map((p) => ({ '@id': abs(`${caseStudyPath(p.slug)}#article`) })),
      },
      {
        '@type': 'FAQPage',
        '@id': abs('/#faq'),
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
};

const projectMeta = (p: Project): Meta => {
  const path = caseStudyPath(p.slug);
  const isRails = (p.technologies ?? []).some((tech) => /rails/i.test(tech));
  const title = `${p.name}: ${isRails ? 'Ruby on Rails ' : ''}Case Study | ${site.name}`;
  return {
    title,
    description: p.description,
    path,
    type: 'article',
    graph: [
      website,
      person,
      {
        '@type': 'TechArticle',
        '@id': abs(`${path}#article`),
        headline: p.name,
        description: p.description,
        url: abs(path),
        mainEntityOfPage: abs(path),
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
        dateModified: nowIso(),
        inLanguage: 'en',
        ...(p.technologies?.length ? { keywords: p.technologies.join(', ') } : {}),
        ...(p.domain ? { genre: p.domain } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: abs('/#projects') },
          { '@type': 'ListItem', position: 3, name: p.name, item: abs(path) },
        ],
      },
    ],
  };
};

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON inside <script>: escape "<" so no string can close the tag. */
const jsonLd = (graph: object[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

export const headFor = (path: string): string => {
  const route = resolveRoute(path);
  const m = route.kind === 'project' ? projectMeta(route.project) : homeMeta();
  const url = abs(m.path);

  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="author" content="${esc(site.name)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="me" href="${site.github}" />`,
    `<link rel="me" href="${site.linkedin}" />`,
    `<meta property="og:type" content="${m.type}" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${site.name}, ${site.role}`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    m.preloadHeadshot
      ? `<link rel="preload" as="image" href="/headshot.webp" imagesrcset="/headshot-600.webp 600w, /headshot.webp 1200w" imagesizes="(max-width: 720px) 90vw, 360px" fetchpriority="high" />`
      : '',
    `<script type="application/ld+json">${jsonLd(m.graph)}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
};

/* --- Sitemap and llms.txt --------------------------------------------- */

export const sitemapXml = (): string => {
  const lastmod = today();
  const urls = routes
    .map(
      (r) =>
        `  <url>\n    <loc>${abs(r)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${r === '/' ? '1.0' : '0.8'}</priority>\n  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

/** https://llmstxt.org — a plain-Markdown briefing for LLM crawlers. */
export const llmsTxt = (): string => {
  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.name} is a ${site.role} based in Lahore, Pakistan, working remotely with European and US teams. In Daniyal's words: "${site.tagline}"`,
    '',
    '## Profiles',
    '',
    `- [Portfolio](${abs('/')}): services, projects, experience and contact`,
    `- [GitHub](${site.github})`,
    `- [LinkedIn](${site.linkedin})`,
    `- [Upwork](${site.upwork})`,
    `- Email: ${site.email}`,
    '',
    '## Experience',
    '',
    ...experience.flatMap((job) =>
      job.roles.map((r) => `- ${r.title}, ${job.company} (${job.context}), ${r.period}`),
    ),
    '',
    '## Case studies',
    '',
    ...caseStudies.map((p) => `- [${p.name}](${abs(caseStudyPath(p.slug))}): ${p.description}`),
    '',
    '## Frequently asked questions',
    '',
    ...faqs.flatMap((f) => [`### ${f.question}`, '', f.answer, '']),
  ];
  return lines.join('\n');
};

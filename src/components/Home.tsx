import React from 'react';
import {
  FaLinkedin,
  FaEnvelope,
  FaGithub,
  FaArrowRight,
  FaFileDownload,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { site } from '../data/site';
import './Home.css';

/* --------------------------------------------------------------------------
 * Console tile. The whole session is in the HTML from the first byte (so
 * crawlers and screen readers get it); CSS alone plays the typing effect.
 * ------------------------------------------------------------------------ */

type ConsoleStep = { input: string; output: string };

const SESSION: ConsoleStep[] = [
  {
    input: 'daniyal = Engineer.find_by(name: "Daniyal Haider")',
    output: '=> #<Engineer role: "Senior Ruby on Rails Engineer", based: "Lahore · Remote">',
  },
  {
    input: 'daniyal.stack',
    output: '=> [:rails_8, :postgresql, :redis, :sidekiq, :hotwire, :kubernetes, :aws]',
  },
  {
    input: 'daniyal.helps_with',
    output: '=> ["Rails performance", "N+1 queries", "AI & LLM features", "APIs"]',
  },
  {
    input: 'daniyal.available_for_contract?',
    output: '=> true',
  },
];

const TYPE_MS = 38; // per character
const START_MS = 500;

/** Precompute when each line starts, so the CSS can stagger them. */
const timeline = (() => {
  let t = START_MS;
  const steps = SESSION.map((step) => {
    const inputAt = t;
    t += step.input.length * TYPE_MS + 260;
    const outputAt = t;
    t += 520;
    return { ...step, inputAt, outputAt };
  });
  return { steps, endAt: t };
})();

/** Tiny Ruby highlighter: strings, symbols, constants. Enough for this session. */
const TOKEN = /("[^"]*")|(:[a-z_0-9]+\??)|(\b[A-Z][A-Za-z]+\b)/g;

const highlight = (code: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(code.slice(last, i));
    const cls = m[1] ? 'tok-str' : m[2] ? 'tok-sym' : 'tok-const';
    out.push(
      <span key={i} className={cls}>
        {m[0]}
      </span>,
    );
    last = i + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
};

const cssVars = (vars: Record<string, string | number>) => vars as React.CSSProperties;

const RailsConsole: React.FC = () => (
  <div className="bento-tile tile-console" aria-label="Rails console introducing Daniyal Haider">
    <div className="console-bar" aria-hidden="true">
      <span className="console-dot" />
      <span className="console-dot" />
      <span className="console-dot" />
      <span className="console-title">bin/rails console</span>
    </div>
    <pre className="console-body">
      <code>
        {timeline.steps.map((step) => (
          <React.Fragment key={step.input}>
            <span className="console-line" style={cssVars({ '--d': `${step.inputAt}ms` })}>
              <span className="console-prompt" aria-hidden="true">
                irb&gt;{' '}
              </span>
              <span
                className="console-typed"
                style={cssVars({
                  '--n': step.input.length,
                  '--d': `${step.inputAt}ms`,
                  '--dur': `${step.input.length * TYPE_MS}ms`,
                })}
              >
                {highlight(step.input)}
              </span>
            </span>
            <span
              className={`console-line console-output ${step.output === '=> true' ? 'is-true' : ''}`}
              style={cssVars({ '--d': `${step.outputAt}ms` })}
            >
              {highlight(step.output)}
            </span>
          </React.Fragment>
        ))}
        <span className="console-line" style={cssVars({ '--d': `${timeline.endAt}ms` })} aria-hidden="true">
          <span className="console-prompt">irb&gt; </span>
          <span className="console-caret" />
        </span>
      </code>
    </pre>
  </div>
);

const Home: React.FC = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="container-x">
        <div className="bento">
          {/* Intro ------------------------------------------------------- */}
          <div className="bento-tile tile-intro">
            <p className="hero-status">
              <span className="hero-status-dot" aria-hidden="true" />
              Available for remote contract work
            </p>

            <h1 className="hero-title">
              <span className="sr-only">{site.name}, {site.role}: </span>
              Faster Rails apps.
              <br />
              <span className="hero-title-accent">AI features that work.</span>
            </h1>

            <p className="hero-desc">
              I help SaaS teams speed up and scale their Ruby on Rails apps: slow queries, N+1s,
              background jobs piling up, PostgreSQL schemas, and Kubernetes and AWS deployments. I
              also ship LLM features into existing Rails products without a rewrite.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#contact">
                Start a project <FaArrowRight aria-hidden="true" />
              </a>
              <a className="btn btn-ghost" href="#projects">
                View my work
              </a>
            </div>
          </div>

          {/* Portrait ---------------------------------------------------- */}
          <div className="bento-tile tile-photo">
            <picture>
              <source
                type="image/webp"
                srcSet="/headshot-600.webp 600w, /headshot.webp 1200w"
                sizes="(max-width: 720px) 90vw, 360px"
              />
              <img
                src="/headshot.jpg"
                srcSet="/headshot-600.jpg 600w, /headshot.jpg 1200w"
                sizes="(max-width: 720px) 90vw, 360px"
                alt={`${site.name}, ${site.role}`}
                width={1200}
                height={1463}
                decoding="async"
                className="tile-photo-img"
              />
            </picture>
            <div className="tile-photo-caption">
              <span className="tile-photo-name">{site.name}</span>
              <span className="tile-photo-role">{site.role}</span>
              <span className="tile-photo-meta">
                <FaMapMarkerAlt aria-hidden="true" /> {site.location}
              </span>
            </div>
          </div>

          <RailsConsole />

          {/* Links ------------------------------------------------------- */}
          <nav className="bento-tile tile-links" aria-label="Profiles and résumé">
            <a href={site.github} target="_blank" rel="noopener noreferrer me" className="tile-link">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer me" className="tile-link">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
            <a href={`mailto:${site.email}`} className="tile-link">
              <FaEnvelope aria-hidden="true" /> Email
            </a>
            <a href={site.resume} download={site.resumeFilename} className="tile-link">
              <FaFileDownload aria-hidden="true" /> Résumé
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default Home;

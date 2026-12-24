import React from 'react';
import { FaLinkedin, FaEnvelope, FaGithub, FaArrowDown, FaFileDownload } from 'react-icons/fa';
import { site } from '../data/site';
import './Home.css';

/** Text, not logos — no extra network requests above the fold. */
const HERO_STACK = [
  'Ruby on Rails 7 & 8',
  'PostgreSQL',
  'Redis',
  'Sidekiq',
  'Hotwire',
  'Kubernetes',
  'AWS',
  'LLM Integration',
];

const Home: React.FC = () => (
  <section id="home" className="hero">
    {/* Decorative background wash. */}
    <div className="hero-glow" aria-hidden="true" />

    <div className="container-x hero-inner">
      <div className="hero-content">
        <p className="hero-status">
          <span className="hero-status-dot" aria-hidden="true" />
          Available for remote contract work
        </p>

        <h1 className="hero-title">
          Faster Rails apps.
          <br />
          <span className="hero-title-accent">AI features that work.</span>
        </h1>

        <p className="hero-role">
          {site.role} <span className="hero-role-sep">·</span> {site.location}
        </p>

        <p className="hero-desc">
          I help SaaS teams speed up and scale their Ruby on Rails apps: slow queries, N+1s,
          background jobs piling up, PostgreSQL schemas, and Kubernetes and AWS deployments. I also
          ship LLM features into existing Rails products without a rewrite.
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#contact">
            Start a project <FaArrowDown aria-hidden="true" />
          </a>
          <a className="btn btn-ghost" href="#projects">
            View my work
          </a>
        </div>

        <ul className="hero-socials">
          <li>
            <a href={site.resume} download={site.resumeFilename} aria-label="Download résumé (PDF)">
              <FaFileDownload />
            </a>
          </li>
          <li>
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <FaGithub />
            </a>
          </li>
          <li>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin />
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} aria-label={`Email ${site.name}`}>
              <FaEnvelope />
            </a>
          </li>
        </ul>
      </div>

      <div className="hero-portrait">
        <div className="hero-portrait-frame">
          <picture>
            <source
              type="image/webp"
              srcSet="/headshot-600.webp 600w, /headshot.webp 1200w"
              sizes="(max-width: 768px) 70vw, 420px"
            />
            <img
              src="/headshot.jpg"
              srcSet="/headshot-600.jpg 600w, /headshot.jpg 1200w"
              sizes="(max-width: 768px) 70vw, 420px"
              alt={`${site.name}, ${site.role}`}
              width={1200}
              height={1463}
              /* LCP element; the preload in index.html already fetches it at
                 high priority (fetchPriority as a prop needs React 19). */
              decoding="async"
              className="hero-portrait-img"
            />
          </picture>
          <span className="hero-portrait-badge">{site.role}</span>
        </div>
      </div>
    </div>

    <div className="hero-stack">
      <div className="container-x">
        <ul className="hero-stack-list">
          {HERO_STACK.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Home;

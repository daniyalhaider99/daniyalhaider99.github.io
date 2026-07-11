import React from 'react';
import { FaLinkedin, FaEnvelope, FaGithub, FaArrowDown, FaFileDownload } from 'react-icons/fa';
import { site } from '../data/site';
import './Home.css';

/** Text, not logos — no extra network requests above the fold. */
const HERO_STACK = [
  'Ruby on Rails',
  'PostgreSQL',
  'Redis',
  'Docker',
  'Kubernetes',
  'AWS',
  'OpenAI',
  'Claude',
];

const Home: React.FC = () => (
  <section id="home" className="hero">
    {/* Decorative background wash. */}
    <div className="hero-glow" aria-hidden="true" />

    <div className="container-x hero-inner">
      <div className="hero-content">
        <p className="hero-status">
          <span className="hero-status-dot" aria-hidden="true" />
          Open for new projects
        </p>

        <h1 className="hero-title">
          Crafting scalable
          <br />
          <span className="hero-title-accent">web solutions</span>
        </h1>

        <p className="hero-role">
          {site.role} <span className="hero-role-sep">·</span> Ruby on Rails &amp; AI
        </p>

        <p className="hero-desc">
          Showcasing clean code, powerful back-end systems, and user-focused web applications built
          with expertise in Ruby on Rails. Explore projects that deliver performance, security, and
          scalability.
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            View my work <FaArrowDown aria-hidden="true" />
          </a>
          <a className="btn btn-ghost" href={site.resume} download={site.resumeFilename}>
            <FaFileDownload aria-hidden="true" /> Download résumé
          </a>
        </div>

        <ul className="hero-socials">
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
              /* This is the LCP element — load it eagerly, at high priority. */
              fetchPriority="high"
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

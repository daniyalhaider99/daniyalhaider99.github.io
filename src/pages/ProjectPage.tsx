import React from 'react';
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt, FaGithub, FaLink } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Project, caseStudies, caseStudyPath } from '../data/projects';
import { site } from '../data/site';
import './ProjectPage.css';

const Section: React.FC<{ title: string; items?: string[]; text?: string }> = ({
  title,
  items,
  text,
}) => {
  if (!text && !items?.length) return null;
  return (
    <section className="cs-section">
      <h2 className="cs-section-title">{title}</h2>
      {text && <p className="cs-text">{text}</p>}
      {!!items?.length && (
        <ul className="cs-list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
};

const ProjectPage: React.FC<{ project: Project }> = ({ project }) => {
  const {
    name, description, domain, technologies, problemSolved, keyFeatures,
    architectureHighlights, businessImpact, contributions, github, liveDemo, links,
  } = project;

  const others = caseStudies.filter((p) => p.slug !== project.slug);
  const isRails = (technologies ?? []).some((tech) => /rails/i.test(tech));

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className="cs-main">
        <div className="container-x cs-container">
          <nav className="cs-breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/#projects">Projects</a>
              </li>
              <li aria-current="page">{name}</li>
            </ol>
          </nav>

          <header className="cs-hero">
            {domain && <span className="section-eyebrow">{domain}</span>}
            <h1 className="cs-title">{name}</h1>
            <p className="cs-lede">{description}</p>

            {!!technologies?.length && (
              <ul className="cs-tech" aria-label="Technologies">
                {technologies.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            {(github || liveDemo || links?.length) && (
              <div className="cs-links">
                {github && (
                  <a className="btn btn-ghost btn-sm" href={github} target="_blank" rel="noopener noreferrer">
                    <FaGithub aria-hidden="true" /> Code
                  </a>
                )}
                {liveDemo && (
                  <a className="btn btn-primary btn-sm" href={liveDemo} target="_blank" rel="noopener noreferrer">
                    <FaExternalLinkAlt aria-hidden="true" /> Live Demo
                  </a>
                )}
                {links?.map((link) => (
                  <a key={link.href} className="btn btn-ghost btn-sm" href={link.href} target="_blank" rel="noopener noreferrer">
                    <FaLink aria-hidden="true" /> {link.label}
                  </a>
                ))}
              </div>
            )}
          </header>

          <div className="cs-body card-surface">
            <Section title="The problem" text={problemSolved} />
            <Section title="What it does" items={keyFeatures} />
            <Section title="Architecture" items={architectureHighlights} />
            <Section title="What I did" items={contributions} />
            <Section title="Impact" items={businessImpact} />
          </div>

          <aside className="cs-cta card-surface">
            <div>
              <h2 className="cs-cta-title">
                {isRails ? 'Have a Rails app that needs similar work?' : 'Have a project that needs similar work?'}
              </h2>
              <p className="cs-text">
                I take on remote contract work. Tell me about your project.
              </p>
            </div>
            <div className="cs-cta-actions">
              <a className="btn btn-primary" href="/#contact">
                Start a project <FaArrowRight aria-hidden="true" />
              </a>
              <a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                Message on LinkedIn
              </a>
            </div>
          </aside>

          {others.length > 0 && (
            <nav className="cs-more" aria-labelledby="cs-more-title">
              <h2 id="cs-more-title" className="cs-section-title">
                More case studies
              </h2>
              <ul className="cs-more-list">
                {others.map((p) => (
                  <li key={p.slug}>
                    <a href={caseStudyPath(p.slug)} className="cs-more-link card-surface">
                      <span className="cs-more-name">{p.name}</span>
                      {p.domain && <span className="cs-more-domain">{p.domain}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <a className="cs-back" href="/#projects">
            <FaArrowLeft aria-hidden="true" /> All projects
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProjectPage;

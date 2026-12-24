import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaChevronDown, FaLink } from 'react-icons/fa';
import Reveal from './Reveal';
import { projects, Project } from '../data/projects';
import './Works.css';

/** Initials for projects that have no logo asset yet. */
const monogram = (name: string) =>
  name
    .split(/\s+/)
    .filter((word) => /^[a-z0-9]/i.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

/** A titled bullet list that renders nothing when the field is absent. */
const DetailList: React.FC<{ title: string; items?: string[] }> = ({ title, items }) => {
  if (!items?.length) return null;
  return (
    <div className="project-detail-block">
      <h4 className="project-detail-title">{title}</h4>
      <ul className="project-detail-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const [open, setOpen] = useState(false);

  const {
    slug, name, description, imageUrl, domain, featured,
    problemSolved, keyFeatures, technologies, architectureHighlights,
    businessImpact, contributions, github, liveDemo, links, gallery,
  } = project;

  // Only offer the expander when there is genuinely more to show.
  const hasDetails = Boolean(
    problemSolved ||
      keyFeatures?.length ||
      architectureHighlights?.length ||
      businessImpact?.length ||
      contributions?.length ||
      gallery?.length,
  );

  const panelId = `project-panel-${slug}`;

  return (
    <Reveal
      as="article"
      delay={Math.min(index, 5) * 70}
      className={`project-card card-surface ${featured ? 'is-featured' : ''}`}
    >
      <div className="project-head">
        <div className={`project-logo ${imageUrl ? '' : 'is-monogram'}`}>
          {imageUrl ? (
            <img src={imageUrl} alt="" loading="lazy" decoding="async" />
          ) : (
            <span aria-hidden="true">{monogram(name)}</span>
          )}
        </div>
        <div className="project-heading-text">
          <h3 className="project-name">{name}</h3>
          {domain && <span className="project-domain">{domain}</span>}
        </div>
      </div>

      <p className="project-description">{description}</p>

      {!!technologies?.length && (
        <ul className="project-tech">
          {technologies.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
      )}

      {hasDetails && (
        <div id={panelId} className="project-details" hidden={!open}>
          {problemSolved && (
            <div className="project-detail-block">
              <h4 className="project-detail-title">Problem Solved</h4>
              <p className="project-detail-text">{problemSolved}</p>
            </div>
          )}

          <DetailList title="Key Features" items={keyFeatures} />
          <DetailList title="Architecture Highlights" items={architectureHighlights} />
          <DetailList title="Business Impact" items={businessImpact} />
          <DetailList title="My Contributions" items={contributions} />

          {!!gallery?.length && (
            <div className="project-detail-block">
              <h4 className="project-detail-title">Screenshots</h4>
              <div className="project-gallery">
                {gallery.map((shot) => (
                  <img
                    key={shot.src}
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                    className="project-shot"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="project-footer">
        <div className="project-links">
          {github && (
            <a className="btn btn-ghost btn-sm" href={github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> Code
              <span className="sr-only">— {name} source on GitHub</span>
            </a>
          )}
          {liveDemo && (
            <a className="btn btn-primary btn-sm" href={liveDemo} target="_blank" rel="noopener noreferrer">
              <FaExternalLinkAlt aria-hidden="true" /> Live Demo
              <span className="sr-only">— {name}</span>
            </a>
          )}
          {links?.map((link) => (
            <a
              key={link.href}
              className="btn btn-ghost btn-sm"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLink aria-hidden="true" /> {link.label}
            </a>
          ))}
        </div>

        {hasDetails && (
          <button
            type="button"
            className={`project-toggle ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
          >
            {open ? 'Show less' : 'View details'}
            <FaChevronDown className="project-toggle-icon" aria-hidden="true" />
          </button>
        )}
      </div>
    </Reveal>
  );
};

const Works: React.FC = () => {
  // Featured projects lead the grid; everything else keeps its authored order.
  const ordered = [...projects].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <Reveal className="section-head is-centered">
          <span className="section-eyebrow">Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">
            Production platforms I have built, scaled and maintained — AI pipelines, EdTech,
            HealthTech, FinTech, events and large-scale CRM.
          </p>
        </Reveal>

        <div className="projects-grid">
          {ordered.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;

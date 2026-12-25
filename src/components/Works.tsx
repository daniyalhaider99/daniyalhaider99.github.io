import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaArrowRight, FaLink } from 'react-icons/fa';
import Reveal from './Reveal';
import { projects, Project, hasCaseStudy, caseStudyPath } from '../data/projects';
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

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const { slug, name, description, imageUrl, domain, featured, technologies, github, liveDemo, links } =
    project;
  const caseStudy = hasCaseStudy(project) ? caseStudyPath(slug) : null;

  return (
    <Reveal
      as="article"
      delay={Math.min(index, 5) * 70}
      className={`project-card card-surface ${featured ? 'is-featured' : ''} ${
        caseStudy ? 'has-case-study' : ''
      }`}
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
          <h3 className="project-name">
            {/* Stretched link: the whole card opens the case study. */}
            {caseStudy ? (
              <a href={caseStudy} className="project-stretched-link">
                {name}
              </a>
            ) : (
              name
            )}
          </h3>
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

      {(caseStudy || github || liveDemo || links?.length) && (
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

          {caseStudy && (
            <span className="project-cta" aria-hidden="true">
              Read case study <FaArrowRight />
            </span>
          )}
        </div>
      )}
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
            Client work from Tandvacature, Infinikorn, Dubizzle Labs and DevnTech, plus freelance projects. Open a
            card for the full case study.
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

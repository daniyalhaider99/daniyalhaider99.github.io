import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import Reveal from './Reveal';
import { projects, Project, hasCaseStudy, caseStudyPath } from '../data/projects';
import './Works.css';

const AUTOPLAY_MS = 4500;
const MAX_CHIPS = 3;

/** Initials for projects that have no logo asset yet. */
const monogram = (name: string) =>
  name
    .split(/\s+/)
    .filter((word) => /^[a-z0-9]/i.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

const Logo: React.FC<{ project: Project; className: string }> = ({ project, className }) => (
  <span
    className={`${className} ${project.imageUrl ? '' : 'is-monogram'} ${project.logoWide ? 'is-wide' : ''}`}
    aria-hidden="true"
  >
    {project.imageUrl ? (
      <img src={project.imageUrl} alt="" loading="lazy" decoding="async" />
    ) : (
      monogram(project.name)
    )}
  </span>
);

const ProjectCard: React.FC<{ project: Project; position: number; total: number }> = ({
  project,
  position,
  total,
}) => {
  const { slug, name, description, screenshot, domain, technologies } = project;
  const caseStudy = hasCaseStudy(project) ? caseStudyPath(slug) : null;

  return (
    <article
      className={`project-card card-surface ${caseStudy ? 'has-case-study' : ''}`}
      aria-roledescription="slide"
      aria-label={`${position} of ${total}: ${name}`}
    >
      <div className="project-media">
        {screenshot ? (
          <img
            src={screenshot}
            alt={`Screenshot of ${name}`}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="project-cover">
            <Logo project={project} className="project-cover-logo" />
          </div>
        )}
      </div>

      <div className="project-body">
        <div className="project-head">
          <Logo project={project} className="project-logo" />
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

        <div className="project-footer">
          {!!technologies?.length && (
            <ul className="project-tech">
              {technologies.slice(0, MAX_CHIPS).map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          )}
          {caseStudy && (
            <span className="project-cta" aria-hidden="true">
              Case study <FaArrowRight />
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

const Works: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const total = projects.length;

  /** Width of one card plus the gap, i.e. how far one step scrolls. */
  const stepSize = useCallback(() => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>('.project-card');
    if (!track || !card) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  }, []);

  const go = useCallback(
    (direction: 1 | -1) => {
      const track = trackRef.current;
      const step = stepSize();
      if (!track || !step) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      const atStart = track.scrollLeft <= 4;
      if (direction === 1 && atEnd) track.scrollTo({ left: 0, behavior: 'smooth' });
      else if (direction === -1 && atStart) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      else track.scrollBy({ left: direction * step, behavior: 'smooth' });
    },
    [stepSize],
  );

  // Keep the progress bar in sync however the track was moved (buttons, swipe, autoplay).
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
  };

  // Only rotate while the section is on screen.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || !inView || reduceMotion) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') go(1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, inView, go]);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <Reveal className="section-head is-centered">
          <span className="section-eyebrow">Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">Client and freelance projects, newest first.</p>
        </Reveal>

        <Reveal>
          <div
            className="projects-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Projects"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
          >
            <div className="projects-track" ref={trackRef} onScroll={onScroll}>
              {projects.map((project, i) => (
                <ProjectCard key={project.slug} project={project} position={i + 1} total={total} />
              ))}
            </div>

            <div className="projects-controls">
              <button type="button" className="carousel-btn" onClick={() => go(-1)} aria-label="Previous project">
                <FaArrowLeft aria-hidden="true" />
              </button>
              <span className="carousel-progress" aria-hidden="true">
                <span className="carousel-progress-bar" style={{ transform: `scaleX(${0.12 + progress * 0.88})` }} />
              </span>
              <button type="button" className="carousel-btn" onClick={() => go(1)} aria-label="Next project">
                <FaArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Works;

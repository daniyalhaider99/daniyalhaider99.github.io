import React from 'react';
import Reveal from './Reveal';
import { experience } from '../data/experience';
import './Experience.css';

const Experience: React.FC = () => (
  <section id="experience" className="section">
    <div className="container-x">
      <Reveal className="section-head is-centered">
        <span className="section-eyebrow">Experience</span>
        <h2 className="section-title">Where I Have Worked</h2>
        <p className="section-sub">
          4+ years of production Ruby on Rails, from associate engineer to leading backend delivery.
        </p>
      </Reveal>

      <ol className="timeline">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} delay={Math.min(i, 3) * 80} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-card card-surface">
              <header className="timeline-head">
                <div>
                  <h3 className="timeline-company">
                    {job.url ? (
                      <a href={job.url} target="_blank" rel="noopener noreferrer">
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </h3>
                  <p className="timeline-context">{job.context}</p>
                </div>
                <ul className="timeline-roles">
                  {job.roles.map((role) => (
                    <li key={role.title}>
                      <span className="timeline-role">{role.title}</span>
                      <span className="timeline-period">{role.period}</span>
                    </li>
                  ))}
                </ul>
              </header>

              <ul className="timeline-highlights">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              {job.stack.length > 0 && (
                <ul className="timeline-stack">
                  {job.stack.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;

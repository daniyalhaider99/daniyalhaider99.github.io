import React, { useState } from 'react';
import { FaQuoteLeft, FaLinkedin } from 'react-icons/fa';
import Reveal from './Reveal';
import { testimonials } from '../data/testimonials';
import { site } from '../data/site';
import './Testimonials.css';

const INITIAL_COUNT = 6;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

const Testimonials: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? testimonials : testimonials.slice(0, INITIAL_COUNT);
  const remaining = testimonials.length - INITIAL_COUNT;

  return (
    <section id="testimonials" className="section">
      <div className="container-x">
        <Reveal className="section-head is-centered">
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="section-title">What People Say</h2>
          <p className="section-sub">
            Recommendations from engineers, managers, and collaborators I have worked alongside.
          </p>
        </Reveal>

        <div className="testimonials-grid">
          {visible.map((testimonial, i) => (
            <Reveal
              key={testimonial.name}
              delay={Math.min(i, 5) * 60}
              as="article"
              className="testimonial-card card-surface"
            >
              <FaQuoteLeft className="testimonial-quote" aria-hidden="true" />
              <blockquote className="testimonial-text">{testimonial.text}</blockquote>
              <footer className="testimonial-author">
                <span className="testimonial-avatar" aria-hidden="true">
                  {initials(testimonial.name)}
                </span>
                <cite className="testimonial-name">{testimonial.name}</cite>
              </footer>
            </Reveal>
          ))}
        </div>

        <div className="testimonials-actions">
          {remaining > 0 && (
            <button type="button" className="btn btn-ghost" onClick={() => setExpanded((v) => !v)}>
              {expanded ? 'Show fewer' : `Show ${remaining} more recommendations`}
            </button>
          )}
          <a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin aria-hidden="true" /> See all on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

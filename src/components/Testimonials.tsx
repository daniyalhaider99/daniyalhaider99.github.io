import React from 'react';
import { FaQuoteLeft, FaLinkedin } from 'react-icons/fa';
import Reveal from './Reveal';
import { testimonials } from '../data/testimonials';
import { site } from '../data/site';
import './Testimonials.css';

type Testimonial = (typeof testimonials)[number];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

const TestimonialCard: React.FC<{ testimonial: Testimonial; hidden?: boolean }> = ({
  testimonial,
  hidden,
}) => (
  <article className="testimonial-card card-surface" aria-hidden={hidden || undefined}>
    <FaQuoteLeft className="testimonial-quote" aria-hidden="true" />
    <blockquote className="testimonial-text">{testimonial.text}</blockquote>
    <footer className="testimonial-author">
      <span className="testimonial-avatar" aria-hidden="true">
        {initials(testimonial.name)}
      </span>
      <cite className="testimonial-name">{testimonial.name}</cite>
    </footer>
  </article>
);

/**
 * One rolling row. The list is rendered twice so the strip can slide by
 * exactly half its width and loop without a visible jump. The copy is hidden
 * from screen readers, so each quote is announced once.
 */
const MarqueeRow: React.FC<{ items: Testimonial[]; reverse?: boolean }> = ({ items, reverse }) => (
  <div className={`marquee ${reverse ? 'is-reverse' : ''}`}>
    <div className="marquee-track">
      {items.map((t) => (
        <TestimonialCard key={t.name} testimonial={t} />
      ))}
      {items.map((t) => (
        <TestimonialCard key={`${t.name}-copy`} testimonial={t} hidden />
      ))}
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const half = Math.ceil(testimonials.length / 2);

  return (
    <section id="testimonials" className="section">
      <div className="container-x">
        <Reveal className="section-head is-centered">
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="section-title">What People Say</h2>
          <p className="section-sub">Recommendations from people I have worked with.</p>
        </Reveal>
      </div>

      <Reveal className="marquee-stack">
        <MarqueeRow items={testimonials.slice(0, half)} />
        <MarqueeRow items={testimonials.slice(half)} reverse />
      </Reveal>

      <div className="container-x">
        <div className="testimonials-actions">
          <a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin aria-hidden="true" /> See all on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

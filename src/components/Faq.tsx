import React from 'react';
import { FaPlus } from 'react-icons/fa';
import Reveal from './Reveal';
import { faqs } from '../data/faq';
import './Faq.css';

/** Native <details> keeps every answer in the HTML, collapsed or not. */
const Faq: React.FC = () => (
  <section id="faq" className="section" aria-labelledby="faq-title">
    <div className="container-x faq-layout">
      <Reveal className="section-head">
        <span className="section-eyebrow">FAQ</span>
        <h2 id="faq-title" className="section-title">
          Questions Clients Ask
        </h2>
        <p className="section-sub">
          Short answers about how I work, what I work on, and how to start a project.
        </p>
      </Reveal>

      <div className="faq-list">
        {faqs.map((faq, i) => (
          <Reveal key={faq.question} delay={Math.min(i, 4) * 60}>
            <details className="faq-item card-surface" open={i === 0}>
              <summary className="faq-question">
                <h3>{faq.question}</h3>
                <FaPlus className="faq-icon" aria-hidden="true" />
              </summary>
              <p className="faq-answer">{faq.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;

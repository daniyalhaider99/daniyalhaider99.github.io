import React from 'react';
import Reveal from './Reveal';
import { services } from '../data/services';
import './Services.css';

const Services: React.FC = () => (
  <section id="services" className="section">
    <div className="container-x">
      <Reveal className="section-head is-centered">
        <span className="section-eyebrow">Services</span>
        <h2 className="section-title">How I Can Help</h2>
        <p className="section-sub">
          End-to-end engineering, from architecture and API design through to deployment and
          long-term maintenance.
        </p>
      </Reveal>

      <div className="services-grid">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 70} className="service-card card-surface">
            <div className="service-icon">
              <img src={service.image} alt="" loading="lazy" decoding="async" />
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Services;

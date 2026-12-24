import React from 'react';
import { FaTachometerAlt, FaDatabase, FaCubes, FaPlug, FaBrain, FaCloud } from 'react-icons/fa';
import Reveal from './Reveal';
import { services, Service } from '../data/services';
import './Services.css';

const ICONS: Record<Service['icon'], React.ReactElement> = {
  performance: <FaTachometerAlt />,
  database: <FaDatabase />,
  features: <FaCubes />,
  api: <FaPlug />,
  ai: <FaBrain />,
  cloud: <FaCloud />,
};

const Services: React.FC = () => (
  <section id="services" className="section">
    <div className="container-x">
      <Reveal className="section-head is-centered">
        <span className="section-eyebrow">Services</span>
        <h2 className="section-title">How I Can Help</h2>
        <p className="section-sub">
          Contract work for SaaS teams with a Rails app that needs to be faster, more reliable, or
          smarter.
        </p>
      </Reveal>

      <div className="services-grid">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 70} className="service-card card-surface">
            <div className="service-icon" aria-hidden="true">
              {ICONS[service.icon]}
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

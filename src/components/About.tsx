import React, { useMemo } from 'react';
import { FaCode, FaRocket } from 'react-icons/fa';
import Reveal from './Reveal';
import { projects } from '../data/projects';
import './About.css';

const CAREER_START = new Date(2022, 6, 20);

/** Full years since the start date — rolls over on the anniversary, not on Jan 1. */
const yearsOfExperience = () => {
  const now = new Date();
  let years = now.getFullYear() - CAREER_START.getFullYear();
  const monthDelta = now.getMonth() - CAREER_START.getMonth();
  if (monthDelta < 0 || (monthDelta === 0 && now.getDate() < CAREER_START.getDate())) {
    years -= 1;
  }
  return years;
};

const About: React.FC = () => {
  const years = useMemo(yearsOfExperience, []);

  // Derived, not asserted, so they cannot drift out of date.
  const stats = [
    { icon: <FaCode />, value: `${years}+`, label: 'Years building with Rails' },
    { icon: <FaRocket />, value: `${projects.length}`, label: 'Production projects' },
  ];

  return (
    <section id="about" className="section">
      <div className="container-x about-grid">
        <Reveal className="about-copy">
          <span className="section-eyebrow">About</span>
          <h2 className="about-title">Rails engineer, based in Lahore</h2>

          <p className="about-text">
            I started at DevnTech in 2022 as an associate engineer, building REST APIs in Rails and
            PostgreSQL. Since then I have worked on CRMs, learning platforms, an events platform, a
            lending product and an AI document pipeline, mostly for teams in the US and Europe.
          </p>
          <p className="about-text">
            The work I enjoy most is making slow Rails apps fast: finding N+1 queries, fixing
            background jobs that fall behind, and adding the index a query has been missing. At
            Infinikorn I led backend work across Rails 7 and 8 projects and built the AI ingestion
            pipeline for WinAD.
          </p>
          <p className="about-text">
            I am currently Lead Software Engineer at Tandvacature, a Dutch job platform for dental
            care, and I take on remote contract work alongside it.
          </p>
        </Reveal>

        <Reveal delay={120} className="about-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card card-surface">
              <span className="stat-icon" aria-hidden="true">
                {stat.icon}
              </span>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default About;

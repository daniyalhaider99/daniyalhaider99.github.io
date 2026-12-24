import React from 'react';
import {
  FaServer,
  FaBrain,
  FaDatabase,
  FaCode,
  FaCloud,
  FaVial,
  FaToolbox,
  FaSitemap,
} from 'react-icons/fa';
import Reveal from './Reveal';
import { featuredSkills, skillGroups, SkillGroup } from '../data/skills';
import './Skills.css';

const ICONS: Record<SkillGroup['icon'], React.ReactElement> = {
  backend: <FaServer />,
  ai: <FaBrain />,
  database: <FaDatabase />,
  frontend: <FaCode />,
  cloud: <FaCloud />,
  testing: <FaVial />,
  tools: <FaToolbox />,
  leadership: <FaSitemap />,
};

const Skills: React.FC = () => (
  <section id="skills" className="section">
    <div className="container-x">
      <Reveal className="section-head is-centered">
        <span className="section-eyebrow">Skills</span>
        <h2 className="section-title">Technologies I Work With</h2>
        <p className="section-sub">
          A backend-first toolkit built around Ruby on Rails, production infrastructure, and
          LLM-powered systems.
        </p>
      </Reveal>

      {/* Featured strip — the five-second scan. */}
      <Reveal delay={80} className="skills-featured">
        {featuredSkills.map((skill) => (
          <span key={skill} className="chip chip-accent skills-featured-chip">
            {skill}
          </span>
        ))}
      </Reveal>

      <div className="skills-grid">
        {skillGroups.map((group, i) => (
          <Reveal key={group.category} delay={i * 60} className="skills-card card-surface">
            <div className="skills-card-head">
              <span className="skills-card-icon" aria-hidden="true">
                {ICONS[group.icon]}
              </span>
              <h3 className="skills-card-title">{group.category}</h3>
            </div>
            <ul className="skills-list">
              {group.skills.map((skill) => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;

import React, { useEffect, useMemo, useState } from 'react';
import { FaCode, FaRocket, FaBolt } from 'react-icons/fa';
import Reveal from './Reveal';
import { roleTexts } from '../data/about';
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
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const currentText = roleTexts[textIndex];
    const currentLength = displayText.length;

    const handleTyping = () => {
      if (!isDeleting && currentLength < currentText.length) {
        setDisplayText(currentText.slice(0, currentLength + 1));
        setTypingSpeed(150);
      } else if (isDeleting && currentLength > 0) {
        setDisplayText(currentText.slice(0, currentLength - 1));
        setTypingSpeed(50);
      } else if (!isDeleting && currentLength === currentText.length) {
        setTypingSpeed(2000);
        setIsDeleting(true);
      } else if (isDeleting && currentLength === 0) {
        setIsDeleting(false);
        setTextIndex((textIndex + 1) % roleTexts.length);
        setTypingSpeed(1000);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex, typingSpeed]);

  const years = useMemo(yearsOfExperience, []);

  // Both figures are derived, not asserted — years from the start date, projects
  // from the data file — so they can't drift out of date.
  const stats = [
    { icon: <FaCode />, value: `${years}+`, label: 'Years of Experience' },
    { icon: <FaRocket />, value: `${projects.length}`, label: 'Production Projects Delivered' },
    { icon: <FaBolt />, value: '~30d → 4–5h', label: 'Data migration runtime, rewritten in native SQL' },
  ];

  return (
    <section id="about" className="section">
      <div className="container-x about-grid">
        <Reveal className="about-copy">
          <span className="section-eyebrow">About</span>
          <h2 className="about-title">
            Senior
            <span className="about-typed">
              {displayText}
              <span className="about-cursor" aria-hidden="true" />
            </span>
          </h2>

          <p className="about-text">
            I have spent {years}+ years building, fixing and scaling production Ruby on Rails apps.
            Most of my work sits where an app gets slow or its data gets big: eliminating N+1
            queries, untangling background jobs, tuning PostgreSQL and MySQL, and adding CloudWatch
            alarms so problems surface before users notice them.
          </p>
          <p className="about-text">
            At Dubizzle Labs I rewrote a large data migration in native SQL and cut its runtime from
            roughly 30 days to 4–5 hours. At Infinikorn I led backend delivery across Rails 7 and 8
            projects, took part in a Rails 7 → 8 upgrade, and built an AI ingestion pipeline that
            turned a manual contract-processing workflow into a single review-and-import step.
          </p>
          <p className="about-text">
            I use Claude Code daily, care about clean code reviews, and work remotely with
            international teams from Lahore, Pakistan.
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

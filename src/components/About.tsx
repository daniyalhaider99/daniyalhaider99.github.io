import React, { useEffect, useMemo, useState } from 'react';
import { FaCode, FaRocket } from 'react-icons/fa';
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
    { icon: <FaRocket />, value: `${projects.length}`, label: 'Production Systems Shipped' },
  ];

  return (
    <section id="about" className="section">
      <div className="container-x about-grid">
        <Reveal className="about-copy">
          <span className="section-eyebrow">About</span>
          <h2 className="about-title">
            A Passionate
            <span className="about-typed">
              {displayText}
              <span className="about-cursor" aria-hidden="true" />
            </span>
          </h2>

          <p className="about-text">
            Since writing my first line of code, I have been passionate about creating innovative,
            user-centric software. I thrive on exploring new technologies, collaborating with
            talented teams, and building applications that combine functionality with thoughtful
            design. Whether through pair programming, code reviews, or creative brainstorming, I
            believe collaboration is essential to delivering exceptional results. Outside of coding,
            I recharge through photography, reading, and spending time in nature—activities that
            inspire my creativity and broaden my perspective.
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

import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import { site } from '../data/site';
import './Footer.css';

const Footer: React.FC = () => (
  <footer className="site-footer">
    <div className="container-x footer-inner">
      <div className="footer-brand">
        <a href="#home" className="brand">
          DANIYAL<span className="brand-accent">HAIDER</span>
        </a>
        <p className="footer-tagline">{site.tagline}</p>
      </div>

      <ul className="footer-socials">
        <li>
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <FaGithub />
          </a>
        </li>
        <li>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <FaLinkedin />
          </a>
        </li>
        <li>
          <a href={`mailto:${site.email}`} aria-label={`Email ${site.name}`}>
            <FaEnvelope />
          </a>
        </li>
      </ul>

      <div className="footer-meta">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <a href="#home" className="footer-top">
          Back to top <FaArrowUp aria-hidden="true" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;

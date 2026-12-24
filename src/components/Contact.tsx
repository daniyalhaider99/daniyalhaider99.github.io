import React, { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import Reveal from './Reveal';
import { site } from '../data/site';
import './Contact.css';

type Status = { type: 'success' | 'error' | null; message: string };

const Contact: React.FC = () => {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>({ type: null, message: '' });

  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const result = await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_KEY,
        import.meta.env.VITE_EMAILJS_TEMPLATE_KEY,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      if (result.status !== 200) throw new Error('Failed to send message');

      setStatus({
        type: 'success',
        message: 'Message sent successfully! I will get back to you soon.',
      });
      form.current.reset();
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal className="section-head is-centered">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-sub">
            Have a Rails app that needs to be faster or smarter? Tell me what you are building and I will get back to you.
          </p>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-aside">
            <a className="contact-channel card-surface" href={`mailto:${site.email}`}>
              <span className="contact-channel-icon" aria-hidden="true">
                <FaEnvelope />
              </span>
              <span className="contact-channel-text">
                <span className="contact-channel-label">Email</span>
                <span className="contact-channel-value">{site.email}</span>
              </span>
            </a>

            <a
              className="contact-channel card-surface"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-channel-icon" aria-hidden="true">
                <FaLinkedin />
              </span>
              <span className="contact-channel-text">
                <span className="contact-channel-label">LinkedIn</span>
                <span className="contact-channel-value">Connect with me</span>
              </span>
            </a>

            <a
              className="contact-channel card-surface"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-channel-icon" aria-hidden="true">
                <FaGithub />
              </span>
              <span className="contact-channel-text">
                <span className="contact-channel-label">GitHub</span>
                <span className="contact-channel-value">See my code</span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={100} className="contact-form-wrap card-surface">
            {/* Announced to screen readers the moment the request resolves. */}
            <div role="status" aria-live="polite">
              {status.type && (
                <p className={`contact-alert is-${status.type}`}>
                  {status.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
                  {status.message}
                </p>
              )}
            </div>

            <form ref={form} onSubmit={handleSubmit} className="contact-form" noValidate={false}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="user_name" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="user_email" autoComplete="email" required />
                </div>
              </div>

              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" required />
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={6} required />
              </div>

              <button type="submit" className="btn btn-primary contact-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send message'}
                {!isSubmitting && <FaPaperPlane aria-hidden="true" />}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;

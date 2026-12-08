import React from 'react';
import { SectionMarker } from './SectionMarker';
import { useReveal } from '../hooks/useReveal';

interface ContactFooterProps {
  onOpenAudit: () => void;
}

const SMS_LINK =
  'sms:+13474222073?&body=Hi%20Jaien%2C%20I%27d%20like%20a%20free%20audit%20for%20my%20business.';
const TEL_LINK = 'tel:+13474222073';

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenAudit }) => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <footer
      id="contact"
      ref={ref}
      className={`contact-footer reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ed-container">
        <SectionMarker number={6} label="CONTACT" />

        <h2 className="ed-heading contact-heading">
          LET&apos;S <span className="ed-italic">talk</span>.
        </h2>

        <div className="contact-actions">
          <a href={SMS_LINK} className="contact-btn-primary">
            Text me
          </a>
          <a href={TEL_LINK} className="contact-btn-outline">
            Call
          </a>
          <button
            type="button"
            onClick={onOpenAudit}
            className="contact-audit-link"
          >
            Book a free audit
          </button>
        </div>

        <div className="contact-meta-row">
          <p className="contact-copy">&copy; 2026 Vaena &middot; Queens, NY</p>
          <nav className="contact-links" aria-label="Footer navigation">
            <a href="#problem" className="contact-nav-link">
              Problem
            </a>
            <a href="#services" className="contact-nav-link">
              Services
            </a>
            <a href="#industries" className="contact-nav-link">
              Industries
            </a>
            <a href="#process" className="contact-nav-link">
              Process
            </a>
            <a href="#about" className="contact-nav-link">
              About
            </a>
          </nav>
        </div>
      </div>

      <div className="footer-wordmark-wrap" aria-hidden="true">
        <span className="footer-wordmark">VAENA</span>
      </div>
    </footer>
  );
};

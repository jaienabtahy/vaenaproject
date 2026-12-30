import React from 'react';
import { SectionMarker } from './SectionMarker';
import { useReveal } from '../hooks/useReveal';
import { IS_PREVIEW, SMS_LINK, TEL_LINK, TOW_URL } from '../config';

interface ContactFooterProps {
  onOpenAudit: () => void;
  onOpenAdmin: () => void;
}

const EMAIL_LINK =
  'mailto:info@vaena.org?subject=Free%20Operational%20Audit%20Inquiry';

export const ContactFooter: React.FC<ContactFooterProps> = ({
  onOpenAudit,
  onOpenAdmin,
}) => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <footer
      id="contact"
      ref={ref}
      className={`contact-footer reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ed-container">
        <SectionMarker number={7} label="CONTACT" />

        <h2 className="ed-heading contact-heading">
          LET&apos;S <span className="ed-italic">talk</span>.
        </h2>

        <div className="contact-actions">
          <a href={SMS_LINK} className="contact-btn-primary">
            Text us
          </a>
          <a href={TEL_LINK} className="contact-btn-outline">
            Call
          </a>
          <a href={EMAIL_LINK} className="contact-btn-outline">
            Email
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
          <p className="contact-copy">
            &copy; 2026 Vaena &middot; Queens, NY &middot; (347) 294-7083 &middot;{' '}
            <a href="mailto:info@vaena.org" className="contact-email-link">
              info@vaena.org
            </a>
          </p>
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
            <a href="#realtors" className="contact-nav-link">
              Realtors
            </a>
            <a href={TOW_URL} className="contact-nav-link">
              Tow companies
            </a>
            <a href="#process" className="contact-nav-link">
              Process
            </a>
            <a href="#about" className="contact-nav-link">
              About
            </a>
            {!IS_PREVIEW && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="contact-nav-link contact-nav-button"
              >
                Team
              </button>
            )}
          </nav>
        </div>
      </div>

      <div className="footer-wordmark-wrap" aria-hidden="true">
        <span className="footer-wordmark">VAENA</span>
      </div>
    </footer>
  );
};

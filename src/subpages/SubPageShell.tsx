import React from 'react';
import { MAIN_URL, PHONE_DISPLAY, TEL_LINK } from '../config';

// Shared frame for Vaena's small product pages (tow alerts now, MothFroth later):
// logo back to the main site, the page's own content, and a short footer.
export const SubPageShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="page-wrapper sub-page">
    <header className="sticky-nav-shell">
      <div className="sub-nav-inner">
        <a href={MAIN_URL} className="logo-link" aria-label="Vaena home">
          <img
            src={`${import.meta.env.BASE_URL}images/vaena-logo.png`}
            alt="Vaena Logo"
            className="logo-img"
          />
        </a>
        <a href={MAIN_URL} className="sub-nav-back">
          vaena.org
        </a>
      </div>
    </header>

    <main className="sub-main">{children}</main>

    <footer className="sub-footer">
      <p>
        &copy; 2026 Vaena &middot; Queens, NY &middot;{' '}
        <a href={TEL_LINK} className="contact-email-link">
          {PHONE_DISPLAY}
        </a>{' '}
        &middot;{' '}
        <a href="mailto:info@vaena.org" className="contact-email-link">
          info@vaena.org
        </a>
      </p>
    </footer>
  </div>
);

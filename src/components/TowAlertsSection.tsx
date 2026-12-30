import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { PHONE_E164, TEL_LINK } from '../config';

const TOW_SMS_LINK = `sms:${PHONE_E164}?&body=${encodeURIComponent(
  "Hi Vaena, I run a tow company and I'd like the free week of 311 driveway alerts."
)}`;

const PERKS = ['Free 1-week trial', 'Instant alerts', 'Made for NYC tow companies'];

// A small, low-key offer for tow companies. Deliberately quieter than the realtor section.
export const TowAlertsSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="tow"
      ref={ref}
      className={`ed-section tow-section reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ed-container">
        <div className="ed-glass-card tow-card">
          <span className="tow-eyebrow">For tow companies</span>
          <h3 className="tow-title">Still watching 311 for blocked driveways?</h3>
          <p className="tow-text">
            Get an alert the moment a blocked-driveway complaint comes in on 311, so nobody
            has to sit and watch the screen and your driver can head out first.
          </p>
          <div className="ed-pills">
            {PERKS.map((p) => (
              <span key={p} className="ed-pill">
                {p}
              </span>
            ))}
          </div>
          <div className="tow-actions">
            <a href={TOW_SMS_LINK} className="tow-btn-primary">
              Text us to start the free week
            </a>
            <a href={TEL_LINK} className="tow-btn-outline">
              Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

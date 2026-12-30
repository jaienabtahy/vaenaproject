import React from 'react';
import { SubPageShell } from './SubPageShell';
import { PHONE_E164, TEL_LINK } from '../config';

const TOW_SMS_LINK = `sms:${PHONE_E164}?&body=${encodeURIComponent(
  "Hi Vaena, I run a tow company and I'd like the free week of 311 driveway alerts."
)}`;

const PERKS = ['Free 1-week trial', 'Instant alerts', 'Made for NYC tow companies'];

const STEPS = [
  { n: '01', text: 'Someone files a blocked-driveway complaint on 311.' },
  { n: '02', text: 'You get an alert right away, with the address.' },
  { n: '03', text: 'Your driver heads out before anyone else does.' },
];

export const TowPage: React.FC = () => (
  <SubPageShell>
    <section className="ed-section sub-hero">
      <div className="ed-container">
        <span className="tow-eyebrow">311 Driveway Alerts &middot; For tow companies</span>
        <h1 className="ed-heading sub-heading">
          Still watching 311 for <span className="ed-italic">blocked driveways?</span>
        </h1>
        <p className="ed-subline">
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
    </section>

    <section className="ed-section sub-steps">
      <div className="ed-container">
        <h2 className="mkt-plan-title">
          How it <span className="ed-italic">works.</span>
        </h2>
        <div className="mkt-plan-grid sub-steps-grid">
          {STEPS.map((s) => (
            <div key={s.n} className="ed-glass-card mkt-card">
              <span className="mkt-card-num">{s.n}</span>
              <p className="mkt-card-detail sub-step-text">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="mkt-plan-report">
          Try it free for one week. If the alerts help your trucks get there first, we set
          you up to keep them.
        </p>
      </div>
    </section>
  </SubPageShell>
);

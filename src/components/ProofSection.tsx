import React from 'react';
import { SectionMarker } from './SectionMarker';
import { useReveal } from '../hooks/useReveal';

// Placeholder until a client agrees to be featured. Fill in real numbers only.
const STATS = [
  { value: '—', label: 'new clients in month one' },
  { value: '—', label: 'calls answered' },
  { value: '—', label: 'Google reviews added' },
];

export const ProofSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="results"
      ref={ref}
      className={`ed-section reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ed-container">
        <SectionMarker number={3} label="RESULTS" />
        <h2 className="ed-heading">
          REAL <span className="ed-italic">results</span>
        </h2>

        <div className="ed-glass-card proof-card">
          <span className="ed-pill proof-tag">Case study coming soon</span>
          <p className="proof-quote">
            A Queens business we work with, and what changed in their first month.
          </p>
          <div className="proof-stats">
            {STATS.map((s) => (
              <div key={s.label} className="proof-stat">
                <span className="proof-value">{s.value}</span>
                <span className="proof-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

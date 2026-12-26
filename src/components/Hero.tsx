import React from 'react';
import { CircularMeshCanvas } from './CircularMeshCanvas';

interface HeroProps {
  onOpenAudit: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAudit }) => {
  const goToRealtors = () => {
    document.getElementById('realtors')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main id="hero" className="hero-section">
      {/* White pulsing reactive moth mesh background with bio-synthetic AI agent vibe */}
      <CircularMeshCanvas />

      <div className="hero-content">
        <h1>Digital marketing</h1>
        <h1 className="innovation-text">for NYC small business.</h1>
        <p className="hero-subline">
          Google and Instagram, websites, and an AI agent that answers every call.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            onClick={onOpenAudit}
            className="button lets-talk-button"
          >
            Book Your Free Audit
          </button>
          <button type="button" onClick={goToRealtors} className="hero-secondary-link">
            Realtor? Try the free ZIP feed
          </button>
        </div>
      </div>
    </main>
  );
};

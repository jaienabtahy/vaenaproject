import React from 'react';
import { CircularMeshCanvas } from './CircularMeshCanvas';
import { TOW_URL } from '../config';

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
        <h1>Your Business,</h1>
        <h1 className="innovation-text">Autopiloted.</h1>
        <button
          type="button"
          onClick={onOpenAudit}
          className="button lets-talk-button"
        >
          Book Your Free Audit
        </button>
        <button type="button" onClick={goToRealtors} className="hero-secondary-link">
          Realtor? Try our free ZIP feed
        </button>
        <a href={TOW_URL} className="hero-tertiary-link">
          Tow company? Get 311 driveway calls instantly. No more watching the screen.
        </a>
      </div>

    </main>
  );
};

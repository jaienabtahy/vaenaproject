import React from 'react';
import { SectionMarker } from './SectionMarker';
import { useReveal } from '../hooks/useReveal';

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`ed-section reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ed-container">
        <SectionMarker number={5} label="ABOUT" />

        <h2 className="ed-heading">
          MADE IN <span className="ed-italic">queens</span>
        </h2>

        <p className="about-editorial">
          Vaena is a{' '}
          <span className="ed-pill about-inline-pill">Queens-based</span> studio
          that helps{' '}
          <span className="ed-pill about-inline-pill">local businesses</span> get
          more customers without hiring more staff. We combine{' '}
          <span className="ed-pill about-inline-pill">AI</span>,{' '}
          <span className="ed-pill about-inline-pill">automation</span>, and{' '}
          <span className="ed-pill about-inline-pill">design</span> to make small
          businesses look, sound, and run like big ones.
        </p>
      </div>
    </section>
  );
};

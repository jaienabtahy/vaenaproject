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
          Vaena is run by Jaien, a{' '}
          <span className="ed-pill about-inline-pill">data scientist</span> from{' '}
          <span className="ed-pill about-inline-pill">Queens, NY</span>. I&apos;ve
          built AI and data systems for{' '}
          <span className="ed-pill about-inline-pill">engineering</span> and{' '}
          <span className="ed-pill about-inline-pill">restoration</span>{' '}
          companies, and now I help local businesses get more customers without
          hiring more staff.
        </p>
      </div>
    </section>
  );
};

import React from 'react';
import { SectionMarker } from './SectionMarker';
import { useReveal } from '../hooks/useReveal';

export const ProblemSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="problem"
      ref={ref}
      className={`ed-section reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ed-container">
        <SectionMarker number={1} label="THE PROBLEM" />

        <h2 className="ed-heading">
          YOU&apos;RE BUSY. THEY <span className="ed-italic">called</span> THE NEXT GUY.
        </h2>

        <p className="ed-statement">
          <span className="ed-statement-lead">
            You&apos;re showing a property, on a job site, or slammed during dinner rush.
          </span>{' '}
          <span className="ed-statement-muted">
            The phone rings, nobody picks up, and that customer is gone for good.
          </span>
        </p>
      </div>
    </section>
  );
};

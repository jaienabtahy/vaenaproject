import React from 'react';
import { SectionMarker } from './SectionMarker';
import { useReveal } from '../hooks/useReveal';
import { ProcessStep } from '../types';

const steps: ProcessStep[] = [
  {
    number: '01',
    title: 'Free audit',
    description:
      'We look at how you get customers today and find where they slip through.',
    featured: true,
  },
  {
    number: '02',
    title: 'Set up',
    description:
      'We build your setup around how you already work, usually within a week.',
  },
  {
    number: '03',
    title: 'Improve',
    description: "We check what's working every month and adjust.",
  },
];

export const ProcessSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="process"
      ref={ref}
      className={`ed-section reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ed-container">
        <SectionMarker number={4} label="HOW IT WORKS" />

        <h2 className="ed-heading">
          HOW IT <span className="ed-italic">works</span>
        </h2>

        <div className="ed-process-grid">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`ed-process-card ${
                step.featured ? 'ed-process-card-featured' : 'ed-glass-card'
              }`}
            >
              <span className="ed-process-num">{step.number}</span>
              <div className="ed-process-body">
                <h3 className="ed-process-title">{step.title}</h3>
                <p className="ed-process-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

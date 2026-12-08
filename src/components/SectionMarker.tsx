import React from 'react';

interface SectionMarkerProps {
  number: number;
  label: string;
}

export const SectionMarker: React.FC<SectionMarkerProps> = ({ number, label }) => {
  return (
    <div className="subway-marker">
      <span className="subway-bullet" aria-hidden="true">
        {number}
      </span>
      <span className="subway-label">{label}</span>
    </div>
  );
};

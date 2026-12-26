import React from 'react';

const MARQUEE_ITEMS = [
  'QUEENS',
  'BROOKLYN',
  'MANHATTAN',
  'REALTORS',
  'CONTRACTORS',
  'PIZZA SHOPS',
  'SALONS',
];

const MarqueeGroup: React.FC<{ hidden?: boolean }> = ({ hidden = false }) => (
  <div className="marquee-group" aria-hidden={hidden || undefined}>
    {MARQUEE_ITEMS.map((item, idx) => (
      <React.Fragment key={`${item}-${idx}`}>
        <span className={`marquee-word ${idx % 2 ? 'marquee-word-italic' : ''}`}>
          {idx % 2 ? item.toLowerCase() : item}
        </span>
        <span className="marquee-dot" aria-hidden="true" />
      </React.Fragment>
    ))}
  </div>
);

export const Marquee: React.FC = () => {
  return (
    <div className="marquee-band" aria-label="New York neighborhoods and local businesses served">
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
};

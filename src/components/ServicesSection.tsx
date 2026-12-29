import React, { useEffect, useRef, useState } from 'react';
import { SectionMarker } from './SectionMarker';
import { useReveal } from '../hooks/useReveal';
import { ServiceBlock } from '../types';
import { PHONE_DISPLAY, SMS_LINK } from '../config';

const serviceBlocks: ServiceBlock[] = [
  {
    number: '01',
    name: 'FIND',
    summary: 'We bring new clients to you.',
    tags: ['Instagram content', 'Local ads', 'Lead capture', 'Landing pages'],
    visualType: 'find',
  },
  {
    number: '02',
    name: 'CATCH',
    summary: 'Nobody slips through the cracks.',
    tags: ['AI call agent', 'Instant text-back', 'Auto booking', 'Reminders'],
    visualType: 'catch',
  },
  {
    number: '03',
    name: 'SHOW',
    summary: 'Look as good online as your work really is.',
    tags: ['Websites', 'Google profile', 'Instagram', 'Reviews'],
    visualType: 'show',
  },
  {
    number: '04',
    name: 'GROW',
    summary: 'Digital marketing that keeps new customers coming every month.',
    tags: ['Social media management', 'Paid ads', 'Email campaigns', 'SEO'],
    visualType: 'grow',
  },
];

const marketingPlan = [
  {
    name: 'Social media',
    detail: 'Posts made and scheduled for you every month, in your brand\'s look.',
  },
  {
    name: 'Paid ads',
    detail: 'Google and Instagram ads aimed at the neighborhoods you serve. You set the budget.',
  },
  {
    name: 'Email & text campaigns',
    detail: 'Offers and reminders that bring past customers back through the door.',
  },
  {
    name: 'SEO & Google profile',
    detail: 'Show up when people nearby search for what you do.',
  },
];

const affordPoints = [
  {
    name: 'A local NYC team',
    detail: 'Text us, call us, or meet us in person. Same city, same time zone.',
  },
  {
    name: 'Try it free first',
    detail: 'Start with a free audit of your business, or the free ZIP feed trial if you\'re a realtor.',
  },
  {
    name: 'Only what you need',
    detail: 'A website, marketing, or both. No giant package, just the pieces that fit your business and your budget.',
  },
];

const ServiceMiniIcon: React.FC<{
  type: ServiceBlock['visualType'];
  isActive: boolean;
  iconRef: React.RefObject<HTMLDivElement | null>;
}> = ({ type, isActive, iconRef }) => {
  if (type === 'find') {
    const dots = [
      { cls: 'mini-find-dot-1', sx: -16, sy: -10, delay: '0s' },
      { cls: 'mini-find-dot-2', sx: 17, sy: -8, delay: '1.1s' },
      { cls: 'mini-find-dot-3', sx: -14, sy: 12, delay: '2.2s' },
      { cls: 'mini-find-dot-4', sx: 15, sy: 11, delay: '3.4s' },
      { cls: 'mini-find-dot-5', sx: 0, sy: -18, delay: '4.5s' },
      { cls: 'mini-find-dot-6', sx: -6, sy: 17, delay: '5.6s' },
    ];

    return (
      <div
        ref={iconRef}
        className={`service-mini-icon service-mini-find ${isActive ? 'is-active' : ''}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="svc-mini-svg" fill="none">
          <circle
            cx="24"
            cy="24"
            r="10"
            className="mini-find-ring"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx="24"
            cy="24"
            r="19"
            className="mini-find-ring"
            vectorEffect="non-scaling-stroke"
          />
          <g transform="translate(24, 24)">
            <circle cx="0" cy="0" r="2.6" className="mini-find-core" />
            {dots.map((dot) => (
              <circle
                key={dot.cls}
                cx="0"
                cy="0"
                r="1.35"
                className={`mini-find-dot ${dot.cls}`}
                style={
                  {
                    '--dot-x': `${dot.sx}px`,
                    '--dot-y': `${dot.sy}px`,
                    '--dot-delay': dot.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'grow') {
    const bars = [0.3, 0.48, 0.66, 0.84, 1];
    return (
      <div
        ref={iconRef}
        className={`service-mini-icon service-mini-grow ${isActive ? 'is-active' : ''}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="svc-mini-svg" fill="none">
          {bars.map((scale, idx) => (
            <g key={idx} transform={`translate(${10 + idx * 7}, 38)`}>
              <line
                x1="0"
                y1="-26"
                x2="0"
                y2="0"
                vectorEffect="non-scaling-stroke"
                className={`mini-grow-bar ${idx >= 3 ? 'is-focal' : ''}`}
                style={
                  {
                    '--bar-scale': scale,
                    '--bar-delay': `${idx * 0.25}s`,
                  } as React.CSSProperties
                }
              />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (type === 'catch') {
    const bars = [
      { scale: 0.36, x: 9, accent: false },
      { scale: 0.62, x: 14, accent: false },
      { scale: 0.88, x: 19, accent: true },
      { scale: 1, x: 24, accent: true },
      { scale: 0.84, x: 29, accent: true },
      { scale: 0.58, x: 34, accent: false },
      { scale: 0.38, x: 39, accent: false },
    ];

    return (
      <div
        ref={iconRef}
        className={`service-mini-icon service-mini-catch ${isActive ? 'is-active' : ''}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="svc-mini-svg" fill="none">
          {bars.map((bar, idx) => (
            <g key={bar.x} transform={`translate(${bar.x}, 24)`}>
              <line
                x1="0"
                y1="-14"
                x2="0"
                y2="14"
                vectorEffect="non-scaling-stroke"
                className={`mini-wave-bar ${bar.accent ? 'is-focal' : ''}`}
                style={
                  {
                    '--bar-scale': bar.scale,
                    '--bar-delay': `${idx * 0.22}s`,
                  } as React.CSSProperties
                }
              />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={iconRef}
      className={`service-mini-icon service-mini-show ${isActive ? 'is-active' : ''}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="svc-mini-svg" fill="none">
        <rect
          x="5"
          y="9"
          width="38"
          height="30"
          rx="3"
          className="mini-browser-stroke mini-browser-frame"
          pathLength={100}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M5 16.5V12C5 10.3431 6.34315 9 8 9H40C41.6569 9 43 10.3431 43 12V16.5H5Z"
          className="mini-browser-stroke mini-browser-topbar"
          pathLength={100}
          vectorEffect="non-scaling-stroke"
        />
        <rect
          x="9.5"
          y="21"
          width="12"
          height="13"
          rx="1.5"
          className="mini-browser-stroke mini-browser-card"
          pathLength={100}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="25.5"
          y1="22.5"
          x2="38.5"
          y2="22.5"
          className="mini-browser-stroke mini-browser-line-1"
          pathLength={100}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="25.5"
          y1="27.5"
          x2="36"
          y2="27.5"
          className="mini-browser-stroke mini-browser-line-2"
          pathLength={100}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="25.5"
          y1="32.5"
          x2="33"
          y2="32.5"
          className="mini-browser-stroke mini-browser-line-3"
          pathLength={100}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};

const ServiceRow: React.FC<{ block: ServiceBlock }> = ({ block }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let boostTimer: number | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          window.clearTimeout(boostTimer);
          boostTimer = window.setTimeout(() => {
            setIsActive(false);
          }, 3600);
        } else {
          window.clearTimeout(boostTimer);
          setIsActive(false);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(boostTimer);
    };
  }, []);

  useEffect(() => {
    const iconEl = iconRef.current;
    if (!iconEl || typeof iconEl.getAnimations !== 'function') return;

    const applyPlaybackRate = () => {
      const rate = isActive ? 2 : 1;
      iconEl.getAnimations({ subtree: true }).forEach((animation) => {
        animation.playbackRate = rate;
      });
    };

    applyPlaybackRate();
    const rafId = window.requestAnimationFrame(applyPlaybackRate);

    return () => window.cancelAnimationFrame(rafId);
  }, [isActive]);

  return (
    <div ref={rowRef} className="service-row">
      <span className="service-row-num">{block.number}</span>

      <ServiceMiniIcon type={block.visualType} isActive={isActive} iconRef={iconRef} />

      <h3 className="service-row-name">{block.name}</h3>

      <div className="service-row-details">
        <p className="service-row-summary">{block.summary}</p>
        <div className="ed-pills">
          {block.tags.map((tag) => (
            <span key={tag} className="ed-pill">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ServicesSection: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className={`ed-section reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ed-container">
        <SectionMarker number={2} label="WHAT WE DO" />

        <h2 className="ed-heading">
          WHAT WE <span className="ed-italic">do</span>
        </h2>

        <p className="ed-subline">
          Four building blocks. We pick the right ones for your business.
        </p>

        <div className="service-rows">
          {serviceBlocks.map((block) => (
            <ServiceRow key={block.number} block={block} />
          ))}
        </div>

        <div className="mkt-plan">
          <h3 className="mkt-plan-title">
            Marketing, <span className="ed-italic">every month.</span>
          </h3>
          <p className="ed-subline mkt-plan-sub">
            Add GROW and we run your marketing for you, month after month, so new
            customers keep finding you.
          </p>
          <div className="mkt-plan-grid">
            {marketingPlan.map((item, idx) => (
              <div key={item.name} className="ed-glass-card mkt-card">
                <span className="mkt-card-num">{String(idx + 1).padStart(2, '0')}</span>
                <h4 className="mkt-card-name">{item.name}</h4>
                <p className="mkt-card-detail">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="mkt-plan-report">
            Every month you get a simple report: what we posted, what the ads cost and
            how many people reached out.
          </p>
        </div>

        <div className="afford-band">
          <h3 className="mkt-plan-title">
            Premium quality, <span className="ed-italic">affordable prices.</span>
          </h3>
          <p className="ed-subline mkt-plan-sub">
            Websites and marketing that look high end, priced for small businesses.
            Agency results without the agency bill, so you don&apos;t need thousands of
            dollars to get either.
          </p>
          <div className="afford-grid">
            {affordPoints.map((pt) => (
              <div key={pt.name} className="afford-item">
                <h4 className="mkt-card-name">{pt.name}</h4>
                <p className="mkt-card-detail">{pt.detail}</p>
              </div>
            ))}
          </div>
          <a className="afford-link" href={SMS_LINK}>
            Text {PHONE_DISPLAY} to ask what it would cost you
          </a>
        </div>
      </div>
    </section>
  );
};

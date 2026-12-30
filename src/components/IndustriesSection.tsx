import React, { useEffect, useRef, useState } from 'react';
import { SectionMarker } from './SectionMarker';
import { PhoneDemoScreen } from './PhoneDemo';
import { useReveal } from '../hooks/useReveal';
import { IndustryItem, IndustryId } from '../types';
import { TOW_URL } from '../config';

const industries: IndustryItem[] = [
  {
    id: 'real-estate',
    label: 'REAL ESTATE',
    scenario:
      'We bring you buyer and seller leads, and every lead gets a text back and a showing booked automatically.',
    products: ['FIND', 'CATCH'],
  },
  {
    id: 'contractors',
    label: 'CONTRACTORS',
    scenario:
      "Every estimate request gets answered, even when you're on a job site.",
    products: ['CATCH', 'SHOW'],
  },
  {
    id: 'restaurants',
    label: 'RESTAURANTS',
    scenario:
      "Phone orders and questions handled when you're slammed at 7pm.",
    products: ['CATCH'],
  },
  {
    id: 'local-shops',
    label: 'LOCAL SHOPS',
    scenario:
      'Get found on Google, look legit on Instagram, and never miss a call.',
    products: ['SHOW', 'CATCH'],
  },
];

export const IndustriesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<IndustryId>('real-estate');
  const { ref, isVisible } = useReveal<HTMLElement>();
  const phoneRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const track = trackRef.current;
    const tab = tabRefs.current[activeId];
    if (!track || !tab) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;
    const targetLeft = tab.offsetLeft - track.clientWidth / 2 + tab.offsetWidth / 2;
    track.scrollTo({
      left: Math.max(0, Math.min(targetLeft, maxScroll)),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [activeId, reducedMotion]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    setReducedMotion(motionQuery.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    const el = phoneRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return () => motionQuery.removeEventListener('change', handleMotionChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const activeIndustry =
    industries.find((item) => item.id === activeId) ?? industries[0];

  return (
    <section
      id="industries"
      ref={ref}
      className={`ed-section reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="ed-container">
        <SectionMarker number={3} label="WHO IT'S FOR" />

        <h2 className="ed-heading">
          BUILT FOR <span className="ed-italic">new york</span> BUSINESSES
        </h2>

        <div className="industry-tabs-wrap">
          <div className="pill-nav-bar industry-tabs-bar">
            <div
              ref={trackRef}
              className="pill-nav-track industry-tabs-track"
              role="tablist"
              aria-label="Industries"
            >
              {industries.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[item.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`industry-tab-${item.id}`}
                    aria-selected={isActive}
                    aria-controls="industry-demo-panel"
                    onClick={() => setActiveId(item.id)}
                    className={`pill-nav-item ${isActive ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          id="industry-demo-panel"
          role="tabpanel"
          aria-labelledby={`industry-tab-${activeIndustry.id}`}
        >
          <div className="demo-stage">
            <div
              className="demo-phone"
              ref={phoneRef}
              aria-label={`${activeIndustry.label} live Vaena AI phone demo`}
            >
              <div className="demo-phone-notch" aria-hidden="true" />
              <div className="demo-phone-screen">
                <PhoneDemoScreen
                  key={activeIndustry.id}
                  industryId={activeIndustry.id}
                  inView={inView}
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>
          </div>

          <div key={activeIndustry.id} className="industry-demo-caption">
            <p className="industry-scenario">
              &ldquo;{activeIndustry.scenario}&rdquo;
            </p>

            <div className="industry-setup">
              <span className="industry-setup-label">Powered by</span>
              <div className="industry-product-pills">
                {activeIndustry.products.map((product, idx) => (
                  <React.Fragment key={product}>
                    {idx > 0 && (
                      <span className="industry-plus" aria-hidden="true">
                        +
                      </span>
                    )}
                    <span className="ed-product-pill">{product}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="industries-tow-note">
          Tow company?{' '}
          <a href={TOW_URL} className="industries-tow-link">
            Get 311 driveway alerts the second they come in.
          </a>
        </p>
      </div>
    </section>
  );
};

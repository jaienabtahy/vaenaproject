import React, { useState, useEffect, useRef, useCallback } from 'react';

interface NavSection {
  id: string;
  label: string;
}

const NAV_SECTIONS: NavSection[] = [
  { id: 'hero', label: 'OVERVIEW' },
  { id: 'problem', label: 'PROBLEM' },
  { id: 'services', label: 'SERVICES' },
  { id: 'industries', label: 'INDUSTRIES' },
  { id: 'process', label: 'PROCESS' },
  { id: 'about', label: 'ABOUT' },
  { id: 'contact', label: 'CONTACT' },
];

export const Header: React.FC = () => {
  const [logoError, setLogoError] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');

  const trackRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const clickScrollTimeoutRef = useRef<number | null>(null);
  const isManualScrollRef = useRef(false);

  // Center the active pill inside the horizontal scroll track without disturbing page vertical scroll
  const centerActivePill = useCallback((id: string) => {
    const track = trackRef.current;
    const pill = pillRefs.current[id];
    if (!track || !pill) return;

    const targetLeft = pill.offsetLeft - track.clientWidth / 2 + pill.offsetWidth / 2;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;

    const clampedLeft = Math.max(0, Math.min(targetLeft, maxScroll));
    track.scrollTo({ left: clampedLeft, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    centerActivePill(activeId);
  }, [activeId, centerActivePill]);

  // Observe all existing sections to keep the active pill in sync while scrolling
  useEffect(() => {
    const elements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrollRef.current) return;

        // Pick the topmost intersecting section inside the upper-mid reading band
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -55% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Edge guards for top-of-page and bottom-of-page scroll positions
    const handleScrollBounds = () => {
      if (isManualScrollRef.current) return;
      const scrollY = window.scrollY || window.pageYOffset;
      if (scrollY <= 30) {
        setActiveId('hero');
      } else if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveId('contact');
      }
    };

    window.addEventListener('scroll', handleScrollBounds, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
      if (clickScrollTimeoutRef.current !== null) {
        window.clearTimeout(clickScrollTimeoutRef.current);
      }
    };
  }, []);

  const navigateToSection = (id: string) => {
    setActiveId(id);

    isManualScrollRef.current = true;
    if (clickScrollTimeoutRef.current !== null) {
      window.clearTimeout(clickScrollTimeoutRef.current);
    }
    clickScrollTimeoutRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
    }, 800);

    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky-nav-shell">
      <div className="nav-inner">
        <div className="logo">
          <a
            href="#hero"
            className="logo-link"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection('hero');
            }}
          >
            {!logoError ? (
              <img
                src="/images/vaena-logo.png"
                alt="Vaena Logo"
                className="logo-img"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="logo-placeholder">
                <span className="logo-badge">V</span>
                <span className="logo-text">VAENA</span>
              </div>
            )}
          </a>
        </div>

        <nav className="pill-nav-outer" aria-label="Page sections">
          <div className="pill-nav-bar">
            <div className="pill-nav-track" ref={trackRef}>
              {NAV_SECTIONS.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <button
                    key={section.id}
                    ref={(el) => {
                      pillRefs.current[section.id] = el;
                    }}
                    type="button"
                    onClick={() => navigateToSection(section.id)}
                    className={`pill-nav-item ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {section.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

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
  { id: 'realtors', label: 'REALTORS' },
  { id: 'process', label: 'PROCESS' },
  { id: 'about', label: 'ABOUT' },
  { id: 'contact', label: 'CONTACT' },
];

export const Header: React.FC = () => {
  const [logoError, setLogoError] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [edges, setEdges] = useState({ left: false, right: false });

  const headerRef = useRef<HTMLElement | null>(null);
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

  // When the menu is wider than the space it has, show soft edge fades and let a mouse
  // wheel scroll it sideways, so no link is ever silently cut off.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateEdges = () => {
      const max = track.scrollWidth - track.clientWidth;
      const left = max > 1 && track.scrollLeft > 1;
      const right = max > 1 && track.scrollLeft < max - 1;
      setEdges((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
    };

    const onWheel = (e: WheelEvent) => {
      const max = track.scrollWidth - track.clientWidth;
      if (max <= 1 || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      track.scrollLeft += e.deltaY;
    };

    updateEdges();
    track.addEventListener('scroll', updateEdges, { passive: true });
    track.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', updateEdges, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateEdges) : null;
    ro?.observe(track);
    if (document.fonts?.ready) document.fonts.ready.then(updateEdges).catch(() => {});

    return () => {
      track.removeEventListener('scroll', updateEdges);
      track.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', updateEdges);
      ro?.disconnect();
    };
  }, []);

  // Determine which section currently occupies the top reading line just below the sticky header
  const syncActiveSection = useCallback(() => {
    if (isManualScrollRef.current) return;

    const elements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY <= 20) {
      setActiveId('hero');
      return;
    }

    const docHeight = document.documentElement.scrollHeight;
    if (window.innerHeight + scrollY >= docHeight - 24) {
      setActiveId('contact');
      return;
    }

    const headerHeight =
      headerRef.current?.getBoundingClientRect().height ?? 96;
    const triggerY = Math.max(headerHeight + 28, 112);

    let currentId = elements[0].id;
    for (const el of elements) {
      if (el.getBoundingClientRect().top <= triggerY) {
        currentId = el.id;
      } else {
        break;
      }
    }

    setActiveId(currentId);
  }, []);

  // Observe all sections via IntersectionObserver + rAF scroll sync for accurate up/down tracking
  useEffect(() => {
    const elements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    let rafId: number | null = null;
    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        syncActiveSection();
      });
    };

    const observer = new IntersectionObserver(
      () => {
        scheduleSync();
      },
      {
        rootMargin: '-88px 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    syncActiveSection();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (clickScrollTimeoutRef.current !== null) {
        window.clearTimeout(clickScrollTimeoutRef.current);
      }
    };
  }, [syncActiveSection]);

  const navigateToSection = (id: string) => {
    setActiveId(id);

    isManualScrollRef.current = true;
    if (clickScrollTimeoutRef.current !== null) {
      window.clearTimeout(clickScrollTimeoutRef.current);
    }
    clickScrollTimeoutRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
      syncActiveSection();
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
    <header ref={headerRef} className="sticky-nav-shell">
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
                src={`${import.meta.env.BASE_URL}images/vaena-logo.png`}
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
          <div
            className={`pill-nav-bar ${edges.left ? 'fade-left' : ''} ${edges.right ? 'fade-right' : ''}`}
          >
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

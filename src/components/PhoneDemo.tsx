import React, { useEffect, useState } from 'react';
import { IndustryId } from '../types';

interface TranscriptLine {
  speaker: 'Caller' | 'Sarah' | 'Vaena';
  text: string;
}

interface CallSequenceConfig {
  callTitle: string;
  transcript: TranscriptLine[];
  confirmation: string;
}

const CALL_CONFIGS: Record<
  'contractors' | 'restaurants' | 'real-estate-thread' | 'local-shops-call',
  CallSequenceConfig
> = {
  contractors: {
    callTitle: 'Incoming call · (718) 555-0142',
    transcript: [
      { speaker: 'Caller', text: 'Hi, do you have time for an estimate this week?' },
      {
        speaker: 'Vaena',
        text: 'Yes! We have Thursday at 10am or Friday at 2pm. Which works?',
      },
      { speaker: 'Caller', text: 'Thursday works.' },
      { speaker: 'Vaena', text: "Booked. You'll get a confirmation text now." },
    ],
    confirmation: 'Thu 10:00 AM · Estimate booked ✓',
  },
  restaurants: {
    callTitle: 'Incoming call · 7:14 PM',
    transcript: [
      {
        speaker: 'Caller',
        text: 'Hi, can I get a large pepperoni for delivery?',
      },
      { speaker: 'Vaena', text: "Of course! What's the delivery address?" },
      { speaker: 'Caller', text: '101-15 Liberty Ave.' },
      {
        speaker: 'Vaena',
        text: 'Got it. Large pepperoni to 101-15 Liberty Ave, about 35 minutes. Anything else?',
      },
      { speaker: 'Caller', text: "That's it, thanks!" },
    ],
    confirmation: 'Order #48 · Large pepperoni · Sent to kitchen ✓',
  },
  'real-estate-thread': {
    callTitle: 'New lead · 11106 Astoria',
    transcript: [
      {
        speaker: 'Vaena',
        text: 'Hi Sarah! Thanks for reaching out. Are you free to see a 2BR in Astoria this weekend?',
      },
      { speaker: 'Sarah', text: 'Yes, Saturday morning works!' },
      {
        speaker: 'Vaena',
        text: "Perfect. Booked you for Sat 11:00 AM. We'll text you the address.",
      },
    ],
    confirmation: 'Sat 11:00 AM · Showing booked ✓',
  },
  'local-shops-call': {
    callTitle: 'Incoming call',
    transcript: [
      { speaker: 'Caller', text: 'Hi, do you have any openings today?' },
      {
        speaker: 'Vaena',
        text: 'Yes! We have a 3pm opening. Want us to book it?',
      },
      { speaker: 'Caller', text: 'Yes please.' },
    ],
    confirmation: 'Today 3:00 PM · Appointment booked ✓',
  },
};

const LOCAL_SEARCH_QUERY = 'nail salon near me';

const QUEENS_ZIPS = [
  { zip: '11375', x: 146, y: 88, labelX: 146, labelY: 74 },
  { zip: '11106', x: 74, y: 46, labelX: 74, labelY: 32 },
  { zip: '11432', x: 204, y: 112, labelX: 204, labelY: 98 },
];

type ScreenMode = 'map' | 'search' | 'chat';
type ChatPhase = 'ringing' | 'answered' | 'typing' | 'booked';

interface PhoneScreenProps {
  industryId: IndustryId;
  inView: boolean;
  reducedMotion: boolean;
}

export const PhoneDemoScreen: React.FC<PhoneScreenProps> = ({
  industryId,
  inView,
  reducedMotion,
}) => {
  // Initial stage depends on industry when not reduced motion
  const initialMode: ScreenMode =
    reducedMotion
      ? 'chat'
      : industryId === 'real-estate'
        ? 'map'
        : industryId === 'local-shops'
          ? 'search'
          : 'chat';

  const [mode, setMode] = useState<ScreenMode>(initialMode);
  const [chatPhase, setChatPhase] = useState<ChatPhase>(
    reducedMotion ? 'booked' : 'ringing'
  );
  const [visibleLines, setVisibleLines] = useState<number>(() => {
    if (!reducedMotion) return 0;
    if (industryId === 'real-estate')
      return CALL_CONFIGS['real-estate-thread'].transcript.length;
    if (industryId === 'local-shops')
      return CALL_CONFIGS['local-shops-call'].transcript.length;
    return CALL_CONFIGS[industryId].transcript.length;
  });
  const [typedChars, setTypedChars] = useState<number>(0);

  // Real Estate map stage state
  const [visibleZips, setVisibleZips] = useState<number>(0);
  const [showLeadHeader, setShowLeadHeader] = useState<boolean>(false);
  const [showLeadCard, setShowLeadCard] = useState<boolean>(false);

  // Local Shops search stage state
  const [searchChars, setSearchChars] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [tapRipple, setTapRipple] = useState<boolean>(false);

  useEffect(() => {
    if (reducedMotion) {
      setMode('chat');
      setChatPhase('booked');
      const finalCfg =
        industryId === 'real-estate'
          ? CALL_CONFIGS['real-estate-thread']
          : industryId === 'local-shops'
            ? CALL_CONFIGS['local-shops-call']
            : CALL_CONFIGS[industryId];
      setVisibleLines(finalCfg.transcript.length);
      setTypedChars(
        finalCfg.transcript[finalCfg.transcript.length - 1].text.length
      );
      return;
    }

    if (!inView) return;

    let cancelled = false;
    let timerId: number | undefined;

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        timerId = window.setTimeout(resolve, ms);
      });

    const typeTranscript = async (transcript: TranscriptLine[]) => {
      setChatPhase('typing');
      for (let lineIdx = 0; lineIdx < transcript.length; lineIdx++) {
        if (cancelled) return;
        setVisibleLines(lineIdx + 1);
        setTypedChars(0);
        const fullText = transcript[lineIdx].text;
        for (let c = 1; c <= fullText.length; c++) {
          if (cancelled) return;
          setTypedChars(c);
          await sleep(22);
        }
        await sleep(420);
      }
    };

    const runLoop = async () => {
      while (!cancelled) {
        if (industryId === 'real-estate') {
          // Stage A: Queens map + pulsing zip codes + lead header + lead card
          setMode('map');
          setVisibleZips(0);
          setShowLeadHeader(false);
          setShowLeadCard(false);
          setVisibleLines(0);
          setTypedChars(0);
          setChatPhase('ringing');

          await sleep(450);
          if (cancelled) break;
          setVisibleZips(1);
          await sleep(550);
          if (cancelled) break;
          setVisibleZips(2);
          await sleep(550);
          if (cancelled) break;
          setVisibleZips(3);
          await sleep(500);
          if (cancelled) break;

          setShowLeadHeader(true);
          await sleep(650);
          if (cancelled) break;

          setShowLeadCard(true);
          await sleep(1700);
          if (cancelled) break;

          // Stage B: Text thread
          setMode('chat');
          setChatPhase('answered');
          await sleep(550);
          if (cancelled) break;

          await typeTranscript(CALL_CONFIGS['real-estate-thread'].transcript);
          if (cancelled) break;

          setChatPhase('booked');
          await sleep(3000);
        } else if (industryId === 'local-shops') {
          // Stage A: Google search typing + top result + Call tap ripple
          setMode('search');
          setSearchChars(0);
          setShowResults(false);
          setTapRipple(false);
          setVisibleLines(0);
          setTypedChars(0);
          setChatPhase('ringing');

          await sleep(350);
          if (cancelled) break;

          for (let c = 1; c <= LOCAL_SEARCH_QUERY.length; c++) {
            if (cancelled) break;
            setSearchChars(c);
            await sleep(42);
          }
          await sleep(350);
          if (cancelled) break;

          setShowResults(true);
          await sleep(1100);
          if (cancelled) break;

          setTapRipple(true);
          await sleep(850);
          if (cancelled) break;

          // Stage B: Incoming call -> Vaena AI answered -> transcript -> booked
          setMode('chat');
          setChatPhase('ringing');
          await sleep(1100);
          if (cancelled) break;

          setChatPhase('answered');
          await sleep(850);
          if (cancelled) break;

          await typeTranscript(CALL_CONFIGS['local-shops-call'].transcript);
          if (cancelled) break;

          setChatPhase('booked');
          await sleep(3000);
        } else {
          // Contractors & Restaurants: Call ringing -> answered -> typed transcript -> booked
          const cfg = CALL_CONFIGS[industryId];
          setMode('chat');
          setChatPhase('ringing');
          setVisibleLines(0);
          setTypedChars(0);

          await sleep(1600);
          if (cancelled) break;

          setChatPhase('answered');
          await sleep(900);
          if (cancelled) break;

          await typeTranscript(cfg.transcript);
          if (cancelled) break;

          setChatPhase('booked');
          await sleep(3000);
        }
      }
    };

    runLoop();

    return () => {
      cancelled = true;
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [industryId, inView, reducedMotion]);

  if (mode === 'map') {
    return (
      <div key={mode} className="demo-screen-swap demo-screen-stage">
        <div
          className={`demo-call-header ${showLeadHeader ? 'is-ringing' : 'is-idle-header'}`}
        >
          <div className="demo-call-indicator" aria-hidden="true">
            <span className="demo-pulse-ring" />
            <span className="demo-call-dot" />
          </div>
          <div className="demo-call-meta">
            <span className="demo-call-title">
              {showLeadHeader ? 'New lead · 11106 Astoria' : 'Queens lead radar'}
            </span>
            {showLeadHeader && (
              <span className="demo-call-answered">Matched via Vaena Find</span>
            )}
          </div>
        </div>

        <div className="demo-map-wrap" aria-hidden="true">
          <svg viewBox="0 0 280 170" className="demo-queens-svg" fill="none">
            {/* Minimal Queens borough perimeter */}
            <path
              d="M36 52 L64 26 L108 20 L158 24 L218 32 L252 64 L248 110 L216 144 L164 152 L114 140 L76 132 L44 106 L28 76 Z"
              className="demo-map-outline"
            />
            {/* Minimal internal Queens arterial lines */}
            <path d="M40 72 L152 90 L246 106" className="demo-map-road" />
            <path d="M74 34 L126 116 L186 146" className="demo-map-road" />
            <path d="M148 26 L144 90 L132 142" className="demo-map-road" />

            {QUEENS_ZIPS.slice(0, visibleZips).map((item) => (
              <g key={item.zip} className="demo-zip-pin">
                <circle
                  cx={item.x}
                  cy={item.y}
                  r="11"
                  className="demo-zip-pulse"
                />
                <circle cx={item.x} cy={item.y} r="3.5" className="demo-zip-dot" />
                <text
                  x={item.labelX}
                  y={item.labelY}
                  textAnchor="middle"
                  className="demo-zip-label"
                >
                  {item.zip}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className={`demo-booking-card demo-lead-card ${showLeadCard ? 'is-shown' : ''}`}>
          <span className="demo-booking-dot" aria-hidden="true" />
          <span>Sarah M. · Looking for a 2BR in Astoria · Budget $3,200/mo</span>
        </div>
      </div>
    );
  }

  if (mode === 'search') {
    const typedQuery = LOCAL_SEARCH_QUERY.slice(0, searchChars);
    const isTypingSearch = searchChars < LOCAL_SEARCH_QUERY.length;

    return (
      <div key={mode} className="demo-screen-swap demo-screen-stage">
        <div className="demo-search-bar">
          <svg
            viewBox="0 0 16 16"
            className="demo-search-icon"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
            <line
              x1="10.4"
              y1="10.4"
              x2="13.8"
              y2="13.8"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <span className="demo-search-query">
            {typedQuery}
            {isTypingSearch && <span className="demo-cursor" aria-hidden="true" />}
          </span>
        </div>

        <div className={`demo-search-results ${showResults ? 'is-shown' : ''}`}>
          <div className="demo-result-card is-top-result">
            <div className="demo-result-main">
              <span className="demo-result-rank">Top match</span>
              <p className="demo-result-title">
                Your Business · ★ 4.9 (127 reviews) · Open now
              </p>
            </div>
            <div className={`demo-result-call-btn ${tapRipple ? 'is-tapped' : ''}`}>
              <span>Call</span>
              {tapRipple && <span className="demo-tap-ripple" aria-hidden="true" />}
            </div>
          </div>

          <div className="demo-result-card is-secondary-result" aria-hidden="true">
            <span className="demo-result-ghost-line is-wide" />
            <span className="demo-result-ghost-line is-narrow" />
          </div>

          <div className="demo-result-card is-secondary-result" aria-hidden="true">
            <span className="demo-result-ghost-line is-mid" />
            <span className="demo-result-ghost-line is-narrow" />
          </div>
        </div>

        <div className="demo-booking-card" aria-hidden="true">
          <span className="demo-booking-dot" />
          <span>Appointment booked ✓</span>
        </div>
      </div>
    );
  }

  // Shared transcript + confirmation chat stage (all 4 industries reuse this exact component structure)
  const chatCfg =
    industryId === 'real-estate'
      ? CALL_CONFIGS['real-estate-thread']
      : industryId === 'local-shops'
        ? CALL_CONFIGS['local-shops-call']
        : CALL_CONFIGS[industryId];

  const isRealEstateThread = industryId === 'real-estate';
  const showAnswered =
    isRealEstateThread ||
    chatPhase === 'answered' ||
    chatPhase === 'typing' ||
    chatPhase === 'booked';
  const showBooking = chatPhase === 'booked';

  return (
    <div key={mode} className="demo-screen-swap demo-screen-stage">
      <div className={`demo-call-header ${chatPhase === 'ringing' ? 'is-ringing' : ''}`}>
        <div className="demo-call-indicator" aria-hidden="true">
          <span className="demo-pulse-ring" />
          <span className="demo-call-dot" />
        </div>
        <div className="demo-call-meta">
          <span className="demo-call-title">{chatCfg.callTitle}</span>
          {showAnswered && (
            <span className="demo-call-answered">
              {isRealEstateThread ? 'Vaena AI text-back' : 'Vaena AI answered'}
            </span>
          )}
        </div>
      </div>

      <div className="demo-transcript" aria-live="off">
        {chatCfg.transcript.slice(0, visibleLines).map((line, idx) => {
          const isActiveTyping =
            chatPhase === 'typing' && idx === visibleLines - 1;
          const displayedText = isActiveTyping
            ? line.text.slice(0, typedChars)
            : line.text;
          const isVaena = line.speaker === 'Vaena';

          return (
            <div
              key={idx}
              className={`demo-msg ${isVaena ? 'demo-msg-vaena' : 'demo-msg-caller'}`}
            >
              <span className="demo-msg-speaker">{line.speaker}:</span>{' '}
              <span className="demo-msg-text">
                &ldquo;{displayedText}&rdquo;
                {isActiveTyping && (
                  <span className="demo-cursor" aria-hidden="true" />
                )}
              </span>
            </div>
          );
        })}
      </div>

      <div className={`demo-booking-card ${showBooking ? 'is-shown' : ''}`}>
        <span className="demo-booking-dot" aria-hidden="true" />
        <span>{chatCfg.confirmation}</span>
      </div>
    </div>
  );
};

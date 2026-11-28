import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { CLUB_META, VERTICALS, Vertical } from '../../data/club';

interface BstackHeroProps {
  ready?: boolean;
  onNavigate?: (sectionId: string) => void;
}

const TRACK_ORDER: Vertical['id'][] = ['B/Uild', 'B/Algo', 'B/Hack', 'B/Dev'];

const TRACK_VISUALS: Record<
  Vertical['id'],
  {
    index: string;
    eyebrow: string;
    headline: string;
    detail: string;
  }
> = {
  'B/Uild': {
    index: '01',
    eyebrow: 'Robotics & Hardware',
    headline: 'Autonomous Rovers & Custom PCBs',
    detail: 'KiCAD boards, LiDAR SLAM navigation, and soldered sensor meshes built in the Maker Garage.',
  },
  'B/Algo': {
    index: '02',
    eyebrow: 'Algorithms & Systems',
    headline: 'ICPC Heats & 1v1 Code Duels',
    detail: 'Graph theory, dynamic programming, and microsecond C++ & Rust optimization under contest clocks.',
  },
  'B/Hack': {
    index: '03',
    eyebrow: '36-Hour Sprints',
    headline: 'Zero-to-Demo Weekend Builds',
    detail: 'Cross-functional student squads shipping working hardware & software MVPs in 36 hours.',
  },
  'B/Dev': {
    index: '04',
    eyebrow: 'Open Source & Web',
    headline: 'Campus Platforms & OSS Tooling',
    detail: 'Production TypeScript, Go, and Rust systems shipped across campus and upstream open source.',
  },
};

const MARQUEE_ITEMS = [
  'B/ALGO',
  'B/UILD',
  'B/HACK',
  'B/DEV',
  'ROBOTICS & PCBS',
  '36H HACKATHONS',
  'OPEN SOURCE',
  'SYSTEMS & AI',
  'COMPETITIVE PROGRAMMING',
];

const HERO_SPRING = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 26,
  mass: 0.85,
};

const CARD_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 27,
  mass: 0.82,
};

/** Custom animated vector centerpiece per club vertical */
function TrackArtwork({ id, color }: { id: Vertical['id']; color: string }) {
  if (id === 'B/Uild') {
    return (
      <svg viewBox="0 0 220 120" className="w-full h-full" fill="none" aria-hidden="true">
        {/* LiDAR Sweep Radar + Rover Telemetry Rings */}
        <circle cx="110" cy="60" r="46" stroke={color} strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="110" cy="60" r="30" stroke={color} strokeOpacity="0.38" strokeWidth="1.2" />
        <circle cx="110" cy="60" r="14" stroke={color} strokeOpacity="0.65" strokeWidth="1.4" />
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '110px', originY: '60px' }}
        >
          <path d="M110 60 L152 40" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="143" cy="44" r="3.5" fill="#FFFFFF" />
        </motion.g>
        <circle cx="110" cy="60" r="4" fill={color} />
        <circle cx="84" cy="44" r="2.5" fill="#67E8F9" />
        <circle cx="132" cy="78" r="2.5" fill={color} />
      </svg>
    );
  }

  if (id === 'B/Algo') {
    return (
      <svg viewBox="0 0 220 120" className="w-full h-full" fill="none" aria-hidden="true">
        {/* Animated Shortest-Path Graph */}
        <path d="M36 78 L80 34 L132 76 L182 32" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
        <path d="M36 78 L92 92 L132 76 L176 86" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <path d="M80 34 L138 26 L182 32" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <motion.path
          d="M36 78 L80 34 L132 76 L182 32"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse', ease: [0.22, 1, 0.36, 1] }}
        />
        {[
          [36, 78],
          [80, 34],
          [132, 76],
          [182, 32],
          [92, 92],
          [138, 26],
          [176, 86],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={idx < 4 ? 5 : 3.5}
            fill={idx < 4 ? color : '#1F2430'}
            stroke="#FFFFFF"
            strokeOpacity={idx < 4 ? 0.9 : 0.3}
            strokeWidth="1.5"
          />
        ))}
      </svg>
    );
  }

  if (id === 'B/Hack') {
    return (
      <svg viewBox="0 0 220 120" className="w-full h-full" fill="none" aria-hidden="true">
        {/* 36-Hour Sprint Pulse Waveform */}
        <motion.path
          d="M20 62 H64 L78 28 L96 92 L114 38 L128 76 L142 54 H200"
          stroke={color}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.2, opacity: 0.6 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
        <circle cx="114" cy="38" r="4.5" fill="#FFFFFF" />
        <rect x="44" y="20" width="132" height="80" rx="16" stroke={color} strokeOpacity="0.22" strokeDasharray="5 5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 120" className="w-full h-full" fill="none" aria-hidden="true">
      {/* Live Branching Git Graph */}
      <path d="M36 74 H184" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" />
      <motion.path
        d="M68 74 C86 74, 88 38, 110 38 H148 C164 38, 168 74, 184 74"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="36" cy="74" r="5" fill="#FFFFFF" />
      <circle cx="68" cy="74" r="5" fill={color} />
      <circle cx="110" cy="38" r="5" fill="#67E8F9" />
      <circle cx="148" cy="38" r="5" fill={color} />
      <circle cx="184" cy="74" r="6" fill="#FFFFFF" stroke={color} strokeWidth="2.5" />
    </svg>
  );
}

export default function BstackHero({ ready = true, onNavigate }: BstackHeroProps) {
  const [deck, setDeck] = useState<Vertical['id'][]>(TRACK_ORDER);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const deckRef = useRef<HTMLDivElement | null>(null);

  const frontId = deck[0];
  const frontVertical = VERTICALS[frontId];

  // Gently auto-advance the card deck every 5.5s unless user is tilting/hovering it
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!ready || paused) return;
    const timer = window.setInterval(() => {
      setDeck((prev) => [...prev.slice(1), prev[0]]);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [ready, paused]);

  const cycleNext = () => {
    setDeck((prev) => [...prev.slice(1), prev[0]]);
  };

  const handleDeckMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !deckRef.current) return;
    const r = deckRef.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - ny) * 10,
      ry: (nx - 0.5) * 12,
      gx: Math.round(nx * 100),
      gy: Math.round(ny * 100),
    });
  };

  const resetDeckTilt = () => {
    setPaused(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const navigateTo = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        aria-label="B/Stack — Bosscoder School of Technology Tech Club"
        className="bstack-landing relative z-20 w-full min-h-[100svh] bg-[#000000] text-white flex flex-col justify-between overflow-x-clip"
      >
        {/* Subtle Engineering Grid + Reactive Vertical Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 70% at 50% 42%, #000 30%, transparent 82%)',
            maskImage:
              'radial-gradient(ellipse 85% 70% at 50% 42%, #000 30%, transparent 82%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[6%] w-[520px] h-[520px] rounded-full opacity-25 blur-[130px] transition-colors duration-700"
          style={{ backgroundColor: frontVertical.color }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 left-[4%] w-[360px] h-[360px] rounded-full bg-[#0055FF]/15 blur-[120px]"
        />

        {/* Top Clearance for Dynamic Island Navbar */}
        <div className="h-[58px] sm:h-[68px] shrink-0" aria-hidden="true" />

        {/* Main Front Cover Content */}
        <div className="relative z-10 w-full flex-1 flex items-center py-8 sm:py-12">
          <div className="max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Tech Club Identity, Headline & CTAs */}
              <motion.div
                initial={false}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={HERO_SPRING}
                className="lg:col-span-7 flex flex-col items-start"
              >
                {/* Live Campus Collective Badge */}
                <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-[#19DC84] shadow-[0_0_8px_#19DC84] animate-pulse" />
                  <span className="font-bstack-display text-xs font-semibold tracking-wide text-white/90">
                    B/Stack · {CLUB_META.institution}
                  </span>
                  <span className="hidden sm:inline text-xs text-[#9CA3AF]">
                    · {CLUB_META.established}
                  </span>
                </div>

                {/* Bold Tech Club Display Headline */}
                <h1 className="mt-6 font-bstack-display font-extrabold uppercase tracking-[-0.045em] leading-[0.94] text-[clamp(2.65rem,6vw,5.4rem)] text-white">
                  Where campus
                  <span className="block mt-1">
                    builders{' '}
                    <span className="bg-gradient-to-r from-[#67E8F9] via-[#19DC84] to-[#B4F6CE] bg-clip-text text-transparent">
                      ship real tech.
                    </span>
                  </span>
                </h1>

                {/* Clean Editorial Club Copy */}
                <p className="mt-5 max-w-[54ch] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#A1A6B3]">
                  The student-run engineering collective at Bosscoder School of Technology.
                  From algorithms and custom robotics to 36-hour hackathons and open-source
                  platforms—we learn by shipping together.
                </p>

                {/* Primary Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigateTo('projects')}
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black hover:bg-[#E5E7EB] active:scale-[0.98] font-semibold text-sm tracking-[-0.01em] transition-[background-color,transform] duration-150 cursor-pointer shadow-[0_8px_28px_rgba(255,255,255,0.16)]"
                  >
                    <span>Explore Student Builds</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('events')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/[0.16] bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/30 text-white font-medium text-sm tracking-[-0.01em] transition-colors duration-150 cursor-pointer"
                  >
                    <Layers className="w-4 h-4 text-[#67E8F9]" />
                    <span>Upcoming Hackathons</span>
                  </button>
                </div>

                {/* Club Metrics */}
                <div className="mt-9 pt-6 border-t border-white/[0.1] w-full max-w-[560px] grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {CLUB_META.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="font-bstack-display font-bold text-xl sm:text-2xl text-white tabular-nums tracking-tight">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-xs text-[#9CA3AF]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right Column: Interactive 3D Tactile Vertical Card Deck */}
              <motion.div
                initial={false}
                animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
                transition={{ delay: 0.1, ...HERO_SPRING }}
                className="lg:col-span-5 flex flex-col items-center lg:items-end"
              >
                <div
                  ref={deckRef}
                  onPointerEnter={() => setPaused(true)}
                  onPointerMove={handleDeckMove}
                  onPointerLeave={resetDeckTilt}
                  className="relative w-full max-w-[410px] h-[360px] sm:h-[380px] select-none"
                  style={{ perspective: 1100 }}
                >
                  <motion.div
                    animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className="relative w-full h-full"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <AnimatePresence initial={false}>
                      {deck.map((trackId, depth) => {
                        const v = VERTICALS[trackId];
                        const info = TRACK_VISUALS[trackId];
                        const isFront = depth === 0;

                        return (
                          <motion.div
                            key={trackId}
                            style={{
                              zIndex: TRACK_ORDER.length - depth,
                              originX: 0.5,
                              originY: 0.5,
                            }}
                            initial={{
                              scale: 0.86,
                              y: 36,
                              x: 24,
                              opacity: 0,
                              rotateZ: 6,
                            }}
                            animate={{
                              scale: 1 - depth * 0.055,
                              y: depth * 12,
                              x: depth * 10,
                              opacity: isFront ? 1 : Math.max(0.25, 0.88 - depth * 0.22),
                              rotateZ: depth * 2.2,
                            }}
                            exit={{
                              x: 90,
                              y: -18,
                              opacity: 0,
                              scale: 0.92,
                              rotateZ: 10,
                            }}
                            transition={CARD_SPRING}
                            onClick={() => {
                              if (isFront) cycleNext();
                            }}
                            className={`absolute inset-0 rounded-3xl border overflow-hidden flex flex-col justify-between p-6 ${
                              isFront
                                ? 'cursor-pointer bg-[#0B0D13]/95 border-white/[0.16] shadow-[0_28px_64px_-12px_rgba(0,0,0,0.95)]'
                                : 'pointer-events-none bg-[#090B10]/90 border-white/[0.08]'
                            }`}
                          >
                            {/* Interactive Cursor Specular Sheen on Front Card */}
                            {isFront && (
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300"
                                style={{
                                  background: `radial-gradient(circle 240px at ${tilt.gx}% ${tilt.gy}%, ${v.color}28, transparent 70%)`,
                                }}
                              />
                            )}

                            {/* Card Top Row */}
                            <div className="relative z-10 flex items-center justify-between">
                              <span
                                className="text-xs font-semibold tracking-wide px-2.5 py-1 rounded-full"
                                style={{
                                  backgroundColor: `${v.color}20`,
                                  color: v.color,
                                }}
                              >
                                {info.eyebrow}
                              </span>
                              <span className="font-bstack-display text-xs font-bold tabular-nums text-white/45">
                                {info.index} / 04
                              </span>
                            </div>

                            {/* Animated Vector Emblem */}
                            <div className="relative z-10 h-[126px] my-1 flex items-center justify-center">
                              <TrackArtwork id={trackId} color={v.color} />
                            </div>

                            {/* Card Copy & Actions */}
                            <div className="relative z-10">
                              <div className="flex items-baseline justify-between gap-2">
                                <h3 className="font-bstack-display font-extrabold text-2xl sm:text-[26px] tracking-tight text-white">
                                  {v.name}
                                </h3>
                                <span className="text-xs text-[#9CA3AF]">
                                  Lead · {v.leadName}
                                </span>
                              </div>

                              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#A1A6B3]">
                                {info.detail}
                              </p>

                              <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-xs">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    navigateTo('verticals');
                                  }}
                                  className="inline-flex items-center gap-1 font-semibold hover:underline cursor-pointer"
                                  style={{ color: v.color }}
                                >
                                  <span>Open {v.name}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>

                                <span className="inline-flex items-center gap-1 text-white/55">
                                  <span>Click card for next</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </motion.div>
                </div>

                {/* Quick Track Dot Indicator below Deck */}
                <div className="mt-8 w-full max-w-[410px] flex items-center justify-center gap-2">
                  {TRACK_ORDER.map((id) => {
                    const active = id === frontId;
                    const color = VERTICALS[id].color;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setPaused(true);
                          const idx = deck.indexOf(id);
                          if (idx > 0) setDeck([...deck.slice(idx), ...deck.slice(0, idx)]);
                        }}
                        aria-label={`Show ${id} card`}
                        className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                        style={{
                          width: active ? 26 : 8,
                          backgroundColor: active ? color : 'rgba(255,255,255,0.2)',
                        }}
                      />
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Club Marquee Strip */}
        <div
          className={`relative z-10 w-full bg-[#07080B]/90 border-y border-white/[0.08] overflow-hidden transition-opacity duration-700 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10 bg-gradient-to-r from-black to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10 bg-gradient-to-l from-black to-transparent"
          />

          <div className="animate-bstack-marquee py-3.5 text-xs tracking-[0.1em] text-[#9CA3AF]">
            {[0, 1].map((loopIdx) => (
              <div
                key={loopIdx}
                aria-hidden={loopIdx === 1}
                className="flex items-center shrink-0 gap-8 sm:gap-12 pr-8 sm:pr-12"
              >
                {MARQUEE_ITEMS.map((label) => (
                  <div
                    key={`${loopIdx}-${label}`}
                    className="flex items-center gap-8 sm:gap-12 whitespace-nowrap"
                  >
                    <span className="font-bstack-display font-semibold text-white/85">
                      {label}
                    </span>
                    <span aria-hidden="true" className="text-[#19DC84] font-semibold">
                      /
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

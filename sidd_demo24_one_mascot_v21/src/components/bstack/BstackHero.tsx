import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUpRight, Code2, Cpu, Flame, GitBranch, Terminal } from 'lucide-react';
import { CLUB_META, VERTICALS, Vertical } from '../../data/club';

interface BstackHeroProps {
  ready?: boolean;
  onNavigate?: (sectionId: string) => void;
}

const TRACK_ORDER: Vertical['id'][] = ['B/Algo', 'B/Uild', 'B/Hack', 'B/Dev'];

const TRACK_DETAILS: Record<
  Vertical['id'],
  {
    cmd: string;
    stack: string[];
    output: string;
    icon: typeof Code2;
  }
> = {
  'B/Algo': {
    cmd: 'bstack run --track b/algo',
    stack: ['C++20', 'Rust', 'ICPC Drills', 'Graphs & DP'],
    output: 'Weekly 1v1 coding duels & contest engineering heats.',
    icon: Code2,
  },
  'B/Uild': {
    cmd: 'bstack flash --target rover-x6',
    stack: ['ESP32', 'ROS2', 'KiCAD PCB', '2D LiDAR'],
    output: 'Custom robotics, embedded firmware & sensor meshes.',
    icon: Cpu,
  },
  'B/Hack': {
    cmd: 'bstack sprint --hours 36',
    stack: ['Rapid MVP', 'AI Agents', 'Product UI', 'Live Demo'],
    output: '36-hour campus sprints turning ideas into live builds.',
    icon: Flame,
  },
  'B/Dev': {
    cmd: 'bstack ship --branch main',
    stack: ['TypeScript', 'React', 'Go', 'Open Source'],
    output: 'Full-stack campus platforms & upstream OSS tooling.',
    icon: GitBranch,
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
  stiffness: 320,
  damping: 28,
  mass: 0.85,
};

export default function BstackHero({ ready = true, onNavigate }: BstackHeroProps) {
  const [activeTrack, setActiveTrack] = useState<Vertical['id']>('B/Algo');
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!ready || !autoCycle) return;
    const timer = window.setInterval(() => {
      setActiveTrack((prev) => {
        const idx = TRACK_ORDER.indexOf(prev);
        return TRACK_ORDER[(idx + 1) % TRACK_ORDER.length];
      });
    }, 3600);
    return () => window.clearInterval(timer);
  }, [ready, autoCycle]);

  const currentVertical = VERTICALS[activeTrack];
  const currentMeta = TRACK_DETAILS[activeTrack];
  const TrackIcon = currentMeta.icon;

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
        {/* Subtle Engineering Grid + Ambient Spotlight */}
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
          className="pointer-events-none absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full opacity-25 blur-[130px] transition-colors duration-700"
          style={{ backgroundColor: currentVertical.color }}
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Tech Club Identity, Headline & CTAs */}
              <motion.div
                initial={false}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={HERO_SPRING}
                className="lg:col-span-7 flex flex-col items-start"
              >
                {/* Live Campus Collective Pill */}
                <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-[#19DC84] shadow-[0_0_8px_#19DC84] animate-pulse" />
                  <span className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-white/90">
                    B/Stack · {CLUB_META.institution}
                  </span>
                  <span className="hidden sm:inline font-mono text-[11px] text-[#9CA3AF]">
                    // {CLUB_META.established}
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

                {/* Clear, Authentic Tech Club Intro Copy */}
                <p className="mt-5 max-w-[56ch] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#A1A6B3]">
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
                    <Terminal className="w-4 h-4 text-[#67E8F9]" />
                    <span>Upcoming Hackathons</span>
                  </button>
                </div>

                {/* Compact Telemetry Stats */}
                <div className="mt-9 pt-6 border-t border-white/[0.1] w-full max-w-[560px] grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {CLUB_META.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="font-bstack-display font-bold text-xl sm:text-2xl text-white tabular-nums tracking-tight">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#9CA3AF]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right Column: Interactive Tech Club Terminal & Track Deck */}
              <motion.div
                initial={false}
                animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.97 }}
                transition={{ delay: 0.08, ...HERO_SPRING }}
                className="lg:col-span-5"
              >
                <div className="relative rounded-2xl border border-white/[0.12] bg-[#08090D]/90 backdrop-blur-xl shadow-[0_24px_64px_-12px_rgba(0,0,0,0.9)] overflow-hidden">
                  {/* Terminal Header Chrome */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-white/[0.02]">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/90" />
                    </div>
                    <span className="font-mono text-[11px] text-[#9CA3AF] truncate px-2">
                      bstack@campus:~/collective
                    </span>
                    <span
                      className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/[0.06] text-[#19DC84]"
                    >
                      live
                    </span>
                  </div>

                  {/* Interactive 4-Vertical Tabs */}
                  <div
                    className="grid grid-cols-4 gap-1 p-2 border-b border-white/[0.08] bg-black/40"
                    role="tablist"
                    aria-label="Preview tech club verticals"
                  >
                    {TRACK_ORDER.map((trackId) => {
                      const v = VERTICALS[trackId];
                      const selected = activeTrack === trackId;
                      return (
                        <button
                          key={trackId}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => {
                            setAutoCycle(false);
                            setActiveTrack(trackId);
                          }}
                          className={`relative py-2 px-2 rounded-lg font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                            selected ? 'text-white' : 'text-[#9CA3AF] hover:text-white/85'
                          }`}
                        >
                          {selected && (
                            <motion.span
                              layoutId="hero-terminal-tab"
                              transition={HERO_SPRING}
                              className="absolute inset-0 rounded-lg border"
                              style={{
                                backgroundColor: `${v.color}22`,
                                borderColor: `${v.color}66`,
                              }}
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{trackId}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Track Live Output */}
                  <div className="p-5 sm:p-6 min-h-[250px] flex flex-col justify-between">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTrack}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-9 h-9 rounded-xl flex items-center justify-center border"
                              style={{
                                backgroundColor: `${currentVertical.color}1F`,
                                borderColor: `${currentVertical.color}55`,
                                color: currentVertical.color,
                              }}
                            >
                              <TrackIcon className="w-4 h-4" />
                            </span>
                            <div>
                              <div className="font-bstack-display font-bold text-base text-white leading-tight">
                                {currentVertical.name}
                              </div>
                              <div className="font-mono text-[11px] text-[#9CA3AF]">
                                {currentVertical.shortLabel}
                              </div>
                            </div>
                          </div>

                          <span className="font-mono text-[10.5px] text-[#9CA3AF] text-right">
                            Lead · {currentVertical.leadName}
                          </span>
                        </div>

                        {/* Terminal Command Line */}
                        <div className="mt-4 rounded-xl bg-black/75 border border-white/[0.07] px-3.5 py-2.5 font-mono text-xs">
                          <div className="text-[#19DC84] flex items-center gap-1.5">
                            <span className="text-[#67E8F9]">$</span>
                            <span>{currentMeta.cmd}</span>
                            <span className="term-cursor inline-block w-1.5 h-3.5 bg-[#67E8F9] ml-0.5" />
                          </div>
                          <div className="mt-1.5 text-[#D1D5DB] text-[11.5px] leading-relaxed">
                            → {currentMeta.output}
                          </div>
                        </div>

                        {/* Tech Stack Chips */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {currentMeta.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md font-mono text-[10.5px] bg-white/[0.05] border border-white/[0.08] text-white/85"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div className="mt-5 pt-3.5 border-t border-white/[0.08] flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#9CA3AF] truncate">{currentVertical.cadence}</span>
                      <button
                        type="button"
                        onClick={() => navigateTo('verticals')}
                        className="inline-flex items-center gap-1 font-semibold hover:underline shrink-0 cursor-pointer"
                        style={{ color: currentVertical.color }}
                      >
                        <span>Explore track</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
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

          <div className="animate-bstack-marquee py-3.5 text-[11.5px] sm:text-[12.5px] tracking-[0.1em] text-[#9CA3AF]">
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
                    <span className="font-mono font-semibold text-white/85">{label}</span>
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

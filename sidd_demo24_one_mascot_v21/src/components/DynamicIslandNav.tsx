import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUp, ArrowUpRight, ChevronDown, X } from 'lucide-react';

interface DynamicIslandNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  ready?: boolean;
}

interface IslandNavItem {
  id: string;
  label: string;
  hint: string;
}

const ISLAND_NAV_ITEMS: IslandNavItem[] = [
  { id: 'home', label: 'Home', hint: 'Overview & hero' },
  { id: 'about', label: 'About', hint: 'Club culture' },
  { id: 'verticals', label: 'Verticals', hint: '4 tech tracks' },
  { id: 'projects', label: 'Projects', hint: 'Student builds' },
  { id: 'events', label: 'Events', hint: 'Hackathons & CRT' },
  { id: 'team', label: 'Crew', hint: 'Core members' },
];

type IslandMode = 'boot' | 'notch' | 'expanded';

const NOTCH_FILL = '#111319';

const ISLAND_SPRING = {
  type: 'spring' as const,
  stiffness: 390,
  damping: 30,
  mass: 0.86,
};

const CONTENT_TRANSITION = {
  duration: 0.22,
  ease: [0.16, 1, 0.3, 1] as const,
};

const TACTILE_EXPAND_SPRING = {
  type: 'spring' as const,
  stiffness: 500,
  damping: 26,
  mass: 0.68,
};

const RING_RADIUS = 8.5;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function NotchEar({
  side,
  strokeColor,
}: {
  side: 'left' | 'right';
  strokeColor: string;
}) {
  const isLeft = side === 'left';
  return (
    <motion.svg
      layout="position"
      transition={ISLAND_SPRING}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 relative z-10 pointer-events-none select-none ${
        isLeft ? '-mr-[1px]' : '-ml-[1px]'
      }`}
    >
      <path
        d={
          isLeft
            ? 'M0 0 H18 V18 H17.5 A17.5 17.5 0 0 0 0 0.5 Z'
            : 'M0 0 H18 V0.5 A17.5 17.5 0 0 0 0.5 18 H0 Z'
        }
        fill={NOTCH_FILL}
      />
      <path
        d={
          isLeft
            ? 'M0 0.5 A17.5 17.5 0 0 1 17.5 18'
            : 'M0.5 18 A17.5 17.5 0 0 1 18 0.5'
        }
        stroke={strokeColor}
        strokeWidth="1"
        className="transition-[stroke] duration-200"
      />
    </motion.svg>
  );
}

export default function DynamicIslandNav({
  activeSection,
  onNavigate,
  ready = true,
}: DynamicIslandNavProps) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const [hovered, setHovered] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [activeHovered, setActiveHovered] = useState(false);
  const [booted, setBooted] = useState(ready);
  const [nudging, setNudging] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  const hoverTimeoutRef = useRef<number | null>(null);
  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const scrollProgressRef = useRef(0);
  const prevSectionRef = useRef(activeSection);

  const bindProgressCircle = useCallback((el: SVGCircleElement | null) => {
    progressCircleRef.current = el;
    if (el) {
      el.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - scrollProgressRef.current)}`;
    }
  }, []);

  const activeItem =
    ISLAND_NAV_ITEMS.find((item) => item.id === activeSection) ?? ISLAND_NAV_ITEMS[0];

  const isOpen = hovered || pinnedOpen;

  // Track desktop vs touch/mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Boot morph: starts as a tiny hardware notch and springs into resting notch once intro finishes
  useEffect(() => {
    if (!ready) {
      setBooted(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setBooted(true);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [ready]);

  // Subtle Dynamic Island live-activity pulse when crossing into a new section while collapsed
  useEffect(() => {
    if (prevSectionRef.current !== activeSection) {
      prevSectionRef.current = activeSection;
      setActiveHovered(false);
      if (!isOpen) {
        setNudging(true);
        const timer = window.setTimeout(() => setNudging(false), 180);
        return () => window.clearTimeout(timer);
      }
    }
  }, [activeSection, isOpen]);

  // 120fps rAF scroll listener: updates SVG progress ring directly via ref with zero re-renders
  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, y / maxScroll));
      scrollProgressRef.current = progress;

      if (progressCircleRef.current) {
        progressCircleRef.current.style.strokeDashoffset = `${
          RING_CIRCUMFERENCE * (1 - progress)
        }`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Sync numeric scroll percentage only while expanded notch is open
  useEffect(() => {
    if (!isOpen) return;
    let rafId = 0;
    const syncPct = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = Math.round(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));
      setScrollPct(pct);
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncPct);
    };
    syncPct();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isOpen]);

  // Close expanded notch on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHovered(false);
        setPinnedOpen(false);
        setActiveHovered(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) window.clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!isDesktop) return;
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setHovered(true);
  }, [isDesktop]);

  const handleMouseLeave = useCallback(() => {
    if (!isDesktop) return;
    setActiveHovered(false);
    if (hoverTimeoutRef.current) window.clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = window.setTimeout(() => {
      setHovered(false);
      setPinnedOpen(false);
      hoverTimeoutRef.current = null;
    }, 220);
  }, [isDesktop]);

  const handleClose = useCallback(() => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setHovered(false);
    setPinnedOpen(false);
    setActiveHovered(false);
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      handleClose();
      onNavigate(id);
    },
    [handleClose, onNavigate]
  );

  // Resolve current notch mode
  const mode: IslandMode = !booted ? 'boot' : isOpen ? 'expanded' : 'notch';
  const bottomRadius = mode === 'expanded' ? 26 : mode === 'notch' ? 18 : 15;

  const isActiveExpanding = activeHovered && mode === 'expanded';
  const notchScale =
    mode === 'notch' && nudging
      ? 1.045
      : isActiveExpanding
        ? 1.014
        : 1;

  const rimStroke = isActiveExpanding
    ? 'rgba(180, 246, 206, 0.42)'
    : 'rgba(255, 255, 255, 0.18)';

  return (
    <MotionConfig reducedMotion="user">
      {/* Soft blur backdrop while expanded */}
      <AnimatePresence>
        {mode === 'expanded' && (
          <motion.div
            key="notch-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={handleClose}
            aria-hidden="true"
            className={`fixed inset-0 z-40 bg-black/55 backdrop-blur-[4px] ${
              pinnedOpen ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          />
        )}
      </AnimatePresence>

      {/* Subtle flush top bezel hairline so the curved notch ears blend seamlessly into the top edge */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-40 h-[1px] bg-gradient-to-r from-transparent via-white/[0.14] to-transparent pointer-events-none"
      />

      {/* Flush Top-Center Hardware Notch Wrapper */}
      <div className="bstack-landing fixed top-0 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
        <motion.div
          layout
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          initial={false}
          animate={{ scale: notchScale }}
          transition={{
            layout: ISLAND_SPRING,
            scale: TACTILE_EXPAND_SPRING,
          }}
          style={{
            transformOrigin: 'top center',
            willChange: 'transform',
          }}
          className="pointer-events-auto flex items-start"
        >
          {/* Left Concave Top Fillet */}
          <NotchEar side="left" strokeColor={rimStroke} />

          {/* Flush-Top Notch Body */}
          <motion.nav
            aria-label="Primary Navigation"
            layout
            initial={false}
            animate={{
              borderBottomLeftRadius: bottomRadius,
              borderBottomRightRadius: bottomRadius,
            }}
            transition={{
              layout: ISLAND_SPRING,
              borderBottomLeftRadius: ISLAND_SPRING,
              borderBottomRightRadius: ISLAND_SPRING,
            }}
            style={{
              backgroundColor: NOTCH_FILL,
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
              borderBottomLeftRadius: bottomRadius,
              borderBottomRightRadius: bottomRadius,
              borderColor: rimStroke,
              willChange: 'transform',
            }}
            className={`relative overflow-hidden border-x border-b text-white transition-[border-color,box-shadow] duration-200 ${
              isActiveExpanding
                ? 'shadow-[0_24px_56px_-10px_rgba(0,0,0,0.96),0_10px_28px_-10px_rgba(180,246,206,0.22)]'
                : 'shadow-[0_18px_44px_-12px_rgba(0,0,0,0.95)]'
            }`}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {/* STATE 1: Booting compact hardware notch */}
              {mode === 'boot' && (
                <motion.div
                  key="notch-boot"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92, filter: 'blur(4px)' }}
                  transition={CONTENT_TRANSITION}
                  className="flex items-center justify-center gap-2.5 h-[34px] px-6 min-w-[116px]"
                >
                  <span aria-hidden="true" className="w-8 h-1 rounded-full bg-white/[0.14]" />
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full bg-[#191C26] ring-1 ring-white/[0.14]"
                  />
                </motion.div>
              )}

              {/* STATE 2: Resting Compact Flush-Top Notch (hover or tap to open panel) */}
              {mode === 'notch' && (
                <motion.div
                  key="notch-compact"
                  initial={{ opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
                  transition={CONTENT_TRANSITION}
                  className="flex items-center justify-between gap-3 h-[40px] pl-4 pr-3 min-w-[164px] sm:min-w-[180px]"
                >
                  <button
                    type="button"
                    onClick={() => setPinnedOpen(true)}
                    aria-expanded={false}
                    aria-label={`Open navigation menu — currently in ${activeItem.label}`}
                    className="flex items-center gap-2 flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F6CE] rounded-full"
                  >
                    <div className="relative h-5 overflow-hidden flex items-center min-w-[76px]">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={activeItem.id}
                          initial={{ opacity: 0, y: 8, filter: 'blur(3px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="text-[13px] font-medium text-white whitespace-nowrap shrink-0"
                        >
                          {activeItem.label}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </button>

                  {/* Scroll-progress ring + subtle expand chevron */}
                  <button
                    type="button"
                    onClick={() => setPinnedOpen(true)}
                    aria-label="Expand navigation notch"
                    className="relative w-7 h-7 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F6CE]"
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 22 22"
                      className="-rotate-90 absolute inset-0 m-auto pointer-events-none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="11"
                        cy="11"
                        r={RING_RADIUS}
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1.6"
                      />
                      <circle
                        ref={bindProgressCircle}
                        cx="11"
                        cy="11"
                        r={RING_RADIUS}
                        fill="none"
                        stroke="#B4F6CE"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeDasharray={RING_CIRCUMFERENCE}
                        strokeDashoffset={RING_CIRCUMFERENCE}
                      />
                    </svg>
                    <ChevronDown className="w-3 h-3 text-white/85 relative z-10" />
                  </button>
                </motion.div>
              )}

              {/* STATE 3: Hover / Tap Expanded Notch Panel */}
              {mode === 'expanded' && (
                <motion.div
                  key="notch-expanded"
                  initial={{ opacity: 0, scale: 0.94, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="w-[min(86vw,520px)] p-4 sm:p-5"
                >
                  {/* Header Row */}
                  <div className="flex items-center justify-between gap-4 pb-3.5 border-b border-white/[0.08]">
                    <div className="flex flex-col">
                      <span className="font-bstack-display font-bold text-[14.5px] tracking-[-0.02em] text-white leading-none">
                        Navigation
                      </span>
                      <span className="text-[11.5px] text-[#8E95A5] mt-1 leading-none">
                        Bosscoder School of Technology
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleClose}
                      aria-label="Collapse navigation notch"
                      className="w-8 h-8 rounded-full bg-white/[0.08] hover:bg-white/[0.16] active:scale-95 text-white/85 hover:text-white flex items-center justify-center transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F6CE]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* 2x3 Interactive Destination Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3.5">
                    {ISLAND_NAV_ITEMS.map((item, idx) => {
                      const isActive = activeSection === item.id;
                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.025 + idx * 0.022,
                            duration: 0.22,
                            ease: [0.16, 1, 0.3, 1],
                            scale: TACTILE_EXPAND_SPRING,
                            y: TACTILE_EXPAND_SPRING,
                          }}
                          whileHover={isActive ? { scale: 1.038, y: -1.5 } : { scale: 1.015 }}
                          whileTap={{ scale: 0.97 }}
                          onMouseEnter={() => {
                            if (isActive) setActiveHovered(true);
                          }}
                          onMouseLeave={() => {
                            if (isActive) setActiveHovered(false);
                          }}
                          onClick={() => handleNavigate(item.id)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`group relative flex flex-col justify-between text-left rounded-[18px] p-3.5 min-h-[76px] border transition-[background-color,border-color,box-shadow] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F6CE] ${
                            isActive
                              ? 'bg-[#B4F6CE]/[0.12] hover:bg-[#B4F6CE]/[0.18] border-[#B4F6CE]/40 hover:border-[#B4F6CE]/70 hover:shadow-[0_10px_28px_-8px_rgba(180,246,206,0.28)] text-white'
                              : 'bg-white/[0.035] hover:bg-white/[0.075] border-white/[0.06] hover:border-white/[0.14] text-white/90'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 w-full">
                            <span className="font-bstack-display font-semibold text-[14px] tracking-[-0.015em] whitespace-nowrap">
                              {item.label}
                            </span>
                            <ArrowUpRight
                              className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                isActive ? 'text-[#B4F6CE]' : 'text-white/40 group-hover:text-white/80'
                              }`}
                            />
                          </div>
                          <span className="text-[11.5px] text-[#8E95A5] leading-tight mt-2">
                            {item.hint}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Bottom Utility Bar */}
                  <div className="mt-3.5 pt-3 border-t border-white/[0.07] flex items-center justify-between text-[12px] text-[#8E95A5]">
                    <button
                      type="button"
                      onClick={() => handleNavigate('home')}
                      className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F6CE] rounded-md"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                      <span>Back to top</span>
                    </button>
                    <span className="font-mono text-[11px] tabular-nums text-[#8E95A5]">
                      {scrollPct}% read
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>

          {/* Right Concave Top Fillet */}
          <NotchEar side="right" strokeColor={rimStroke} />
        </motion.div>
      </div>
    </MotionConfig>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DynamicIslandNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  ready?: boolean;
}

interface IslandNavItem {
  id: string;
  label: string;
}

const ISLAND_NAV_ITEMS: IslandNavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'events', label: 'Events' },
  { id: 'team', label: 'Crew' },
];

const SECTION_LABELS: Record<string, string> = {
  home: 'Home',
  about: 'About',
  verticals: 'Verticals',
  projects: 'Projects',
  events: 'Events',
  team: 'Crew',
};

const NOTCH_FILL = '#000000';
const NOTCH_RIM = 'rgba(255, 255, 255, 0.14)';
const NOTCH_RIM_OPEN = 'rgba(59, 130, 246, 0.44)';

type RimDirection = 'TOP' | 'LEFT' | 'BOTTOM' | 'RIGHT';
const RIM_DIRECTIONS: RimDirection[] = ['TOP', 'LEFT', 'BOTTOM', 'RIGHT'];
const RIM_MOVING_MAP: Record<RimDirection, string> = {
  TOP: 'radial-gradient(24% 60% at 50% 0%, #3984FF 0%, rgba(57, 132, 255, 0) 100%)',
  LEFT: 'radial-gradient(18% 55% at 0% 50%, #3984FF 0%, rgba(57, 132, 255, 0) 100%)',
  BOTTOM: 'radial-gradient(28% 65% at 50% 100%, #3984FF 0%, rgba(57, 132, 255, 0) 100%)',
  RIGHT: 'radial-gradient(18% 55% at 100% 50%, #3984FF 0%, rgba(57, 132, 255, 0) 100%)',
};
const RIM_HIGHLIGHT =
  'radial-gradient(85% 180% at 50% 50%, #3984FF 0%, rgba(57, 132, 255, 0) 100%)';

// Authentic Apple Dynamic Island springs: gentle organic bloom on open, crisp settle on close
const OPEN_SPRING = {
  type: 'spring' as const,
  stiffness: 330,
  damping: 24,
  mass: 0.85,
};

const CLOSE_SPRING = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 32,
  mass: 0.8,
};

const WINDOW_SPRING = {
  type: 'spring' as const,
  stiffness: 440,
  damping: 30,
  mass: 0.68,
};

const SQUISH_SPRING = {
  type: 'spring' as const,
  stiffness: 500,
  damping: 26,
  mass: 0.65,
};

interface IslandDimensions {
  collapsedWidth: number;
  expandedWidth: number;
  collapsedHeight: number;
  expandedHeight: number;
  isCompactViewport: boolean;
}

function getResponsiveDimensions(viewportWidth: number): IslandDimensions {
  // Reserve 30px for left/right concave NotchEars + minimum 24px outer screen margin
  const maxSafeBody = Math.max(210, viewportWidth - 54);

  if (viewportWidth < 400) {
    return {
      collapsedWidth: Math.min(168, maxSafeBody),
      expandedWidth: maxSafeBody,
      collapsedHeight: 36,
      expandedHeight: 42,
      isCompactViewport: true,
    };
  }

  if (viewportWidth < 640) {
    return {
      collapsedWidth: 180,
      expandedWidth: Math.min(390, maxSafeBody),
      collapsedHeight: 38,
      expandedHeight: 44,
      isCompactViewport: true,
    };
  }

  if (viewportWidth < 1024) {
    return {
      collapsedWidth: 188,
      expandedWidth: Math.min(468, maxSafeBody),
      collapsedHeight: 38,
      expandedHeight: 44,
      isCompactViewport: false,
    };
  }

  return {
    collapsedWidth: 192,
    expandedWidth: Math.min(488, maxSafeBody),
    collapsedHeight: 38,
    expandedHeight: 46,
    isCompactViewport: false,
  };
}

function NotchEar({
  side,
  strokeColor,
}: {
  side: 'left' | 'right';
  strokeColor: string;
}) {
  const isLeft = side === 'left';
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 relative z-10 pointer-events-none select-none ${
        isLeft ? '-mr-[1px]' : '-ml-[1px]'
      }`}
    >
      <path
        d={
          isLeft
            ? 'M0 0 H16 V16 H15.5 A15.5 15.5 0 0 0 0 0.5 Z'
            : 'M0 0 H16 V0.5 A15.5 15.5 0 0 0 0.5 16 H0 Z'
        }
        fill={NOTCH_FILL}
      />
      <motion.path
        d={
          isLeft
            ? 'M0 0.5 A15.5 15.5 0 0 1 15.5 16'
            : 'M0.5 16 A15.5 15.5 0 0 1 16 0.5'
        }
        animate={{ stroke: strokeColor }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        strokeWidth="1"
      />
    </svg>
  );
}

/** Glossy electric-blue rounded-square app badge matching the Supaste Dynamic Island icon */
function IslandBrandIcon({
  isOpen,
  compact,
}: {
  isOpen: boolean;
  compact: boolean;
}) {
  return (
    <motion.span
      aria-hidden="true"
      animate={{ scale: isOpen ? 1.06 : 1 }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.9 }}
      transition={WINDOW_SPRING}
      className={`relative rounded-[6px] shrink-0 overflow-hidden block ${
        compact ? 'w-[20px] h-[20px]' : 'w-[23px] h-[23px]'
      }`}
      style={{
        background:
          'linear-gradient(180deg, #93C5FD 0%, #3B82F6 26%, #0055FF 68%, #003AD6 100%)',
        boxShadow:
          'inset 0 1px 1px rgba(255, 255, 255, 0.9), inset 0 -2px 4px rgba(0, 20, 100, 0.45), 0 0 10px rgba(0, 85, 255, 0.42)',
      }}
    >
      <span
        className="absolute inset-x-[2.5px] top-[2px] h-[4.5px] rounded-full pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.22) 100%)',
        }}
      />
    </motion.span>
  );
}

export default function DynamicIslandNav({
  activeSection,
  onNavigate,
  ready = true,
}: DynamicIslandNavProps) {
  const [canHover, setCanHover] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : true
  );
  const [dims, setDims] = useState<IslandDimensions>(() =>
    typeof window !== 'undefined'
      ? getResponsiveDimensions(window.innerWidth)
      : getResponsiveDimensions(1280)
  );
  const [hovered, setHovered] = useState(false);
  const [tappedOpen, setTappedOpen] = useState(false);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [booted, setBooted] = useState(ready);
  const [nudging, setNudging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [rimDirection, setRimDirection] = useState<RimDirection>('BOTTOM');

  const hoverTimeoutRef = useRef<number | null>(null);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const prevSectionRef = useRef(activeSection);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({ active: false, startX: 0, startScrollLeft: 0, moved: false });

  const isOpen = booted && (hovered || tappedOpen);
  const activeLabel = SECTION_LABELS[activeSection] ?? 'Home';
  const activeItemInList = ISLAND_NAV_ITEMS.some((i) => i.id === activeSection)
    ? activeSection
    : 'home';
  const slidingWindowId = hoveredItemId ?? activeItemInList;

  // Track pointer capability (mouse vs touch tablet/mobile) & responsive dimensions
  useEffect(() => {
    const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onHoverMqChange = (e: MediaQueryListEvent) => {
      setCanHover(e.matches);
      setHovered(false);
      setTappedOpen(false);
      setHoveredItemId(null);
    };
    const updateDims = () => {
      setDims(getResponsiveDimensions(window.innerWidth));
    };

    setCanHover(hoverMq.matches);
    updateDims();

    hoverMq.addEventListener('change', onHoverMqChange);
    window.addEventListener('resize', updateDims, { passive: true });
    window.addEventListener('orientationchange', updateDims, { passive: true });

    return () => {
      hoverMq.removeEventListener('change', onHoverMqChange);
      window.removeEventListener('resize', updateDims);
      window.removeEventListener('orientationchange', updateDims);
    };
  }, []);

  // Rotate HoverBorderGradient along the Dynamic Island notch edge while collapsed
  useEffect(() => {
    if (isOpen) return;
    const interval = window.setInterval(() => {
      setRimDirection((prev) => {
        const idx = RIM_DIRECTIONS.indexOf(prev);
        return RIM_DIRECTIONS[(idx - 1 + RIM_DIRECTIONS.length) % RIM_DIRECTIONS.length];
      });
    }, 1150);
    return () => window.clearInterval(interval);
  }, [isOpen]);

  // Boot morph from compact hardware pill into resting notch
  useEffect(() => {
    if (!ready) {
      setBooted(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setBooted(true);
    }, 90);
    return () => window.clearTimeout(timer);
  }, [ready]);

  // Authentic Apple Live Activity pulse when active section changes while collapsed
  useEffect(() => {
    if (prevSectionRef.current !== activeSection) {
      prevSectionRef.current = activeSection;
      if (!isOpen) {
        setNudging(true);
        const timer = window.setTimeout(() => setNudging(false), 240);
        return () => window.clearTimeout(timer);
      }
    }
  }, [activeSection, isOpen]);

  // Close on Escape or outside tap
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHovered(false);
        setTappedOpen(false);
        setHoveredItemId(null);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setHovered(false);
        setTappedOpen(false);
        setHoveredItemId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) window.clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const syncScrollBounds = useCallback(() => {
    const el = scrollTrackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  // Sync horizontal scroll bounds & gently reveal active pill after open spring settles
  useEffect(() => {
    if (!isOpen) return;
    const raf = requestAnimationFrame(syncScrollBounds);
    const timer = window.setTimeout(() => {
      const el = scrollTrackRef.current;
      if (el) {
        const activeBtn = el.querySelector<HTMLElement>('[data-active="true"]');
        if (activeBtn) {
          const left = activeBtn.offsetLeft;
          const right = left + activeBtn.offsetWidth;
          if (left < el.scrollLeft || right > el.scrollLeft + el.clientWidth) {
            activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          }
        }
        syncScrollBounds();
      }
    }, 280);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [isOpen, dims.expandedWidth, activeSection, syncScrollBounds]);

  const handleMouseEnter = useCallback(() => {
    if (!canHover || !booted) return;
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setHovered(true);
  }, [canHover, booted]);

  const handleMouseLeave = useCallback(() => {
    if (!canHover) return;
    setHoveredItemId(null);
    if (hoverTimeoutRef.current) window.clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = window.setTimeout(() => {
      setHovered(false);
      setTappedOpen(false);
      hoverTimeoutRef.current = null;
    }, 200);
  }, [canHover]);

  const handleWheelScroll = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollTrackRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
    }
  }, []);

  // Smooth click-and-drag horizontal scroll on desktop mice (touch devices use native swipe)
  const handleTrackPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse' || !scrollTrackRef.current) return;
      dragStateRef.current = {
        active: true,
        startX: e.clientX,
        startScrollLeft: scrollTrackRef.current.scrollLeft,
        moved: false,
      };
    },
    []
  );

  const handleTrackPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    const el = scrollTrackRef.current;
    if (!st.active || !el) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 5) st.moved = true;
    if (st.moved) {
      el.scrollLeft = st.startScrollLeft - dx;
    }
  }, []);

  const handleTrackPointerEnd = useCallback(() => {
    dragStateRef.current.active = false;
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 0);
  }, []);

  const nudgeScroll = useCallback((dir: -1 | 1) => {
    const el = scrollTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 120, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      if (dragStateRef.current.moved) return;
      if (hoverTimeoutRef.current) {
        window.clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      setHovered(false);
      setTappedOpen(false);
      setHoveredItemId(null);
      onNavigate(id);
    },
    [onNavigate]
  );

  const targetWidth = !booted ? 116 : isOpen ? dims.expandedWidth : dims.collapsedWidth;
  const targetHeight = !booted ? 34 : isOpen ? dims.expandedHeight : dims.collapsedHeight;
  const bottomRadius = !booted ? 15 : isOpen ? (dims.isCompactViewport ? 20 : 23) : 17;
  const rimStroke = isOpen ? NOTCH_RIM_OPEN : NOTCH_RIM;
  const activeTransition = isOpen ? OPEN_SPRING : CLOSE_SPRING;

  const maskGradient =
    canScrollLeft && canScrollRight
      ? 'linear-gradient(to right, transparent 0%, black 14px, black calc(100% - 14px), transparent 100%)'
      : canScrollLeft
        ? 'linear-gradient(to right, transparent 0%, black 14px, black 100%)'
        : canScrollRight
          ? 'linear-gradient(to right, black 0%, black calc(100% - 14px), transparent 100%)'
          : 'none';

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle top bezel hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-40 h-[1px] bg-gradient-to-r from-transparent via-white/[0.12] to-transparent pointer-events-none"
      />

      {/* Flush Top-Center Apple Dynamic Island */}
      <div
        className="bstack-landing fixed top-0 inset-x-0 z-50 flex justify-center px-2 sm:px-4 pointer-events-none"
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <motion.div
          ref={wrapperRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          initial={false}
          animate={{
            scaleX: !booted ? 1 : nudging ? 1.045 : 1,
            scaleY: !booted ? 1 : nudging ? 1.03 : 1,
          }}
          whileTap={{ scaleX: 0.985, scaleY: 0.96 }}
          transition={SQUISH_SPRING}
          style={{
            transformOrigin: 'top center',
            willChange: 'transform',
            backfaceVisibility: 'hidden',
          }}
          className="pointer-events-auto flex items-start max-w-full"
        >
          {/* Left Concave Top Fillet */}
          <NotchEar side="left" strokeColor={rimStroke} />

          {/* Pure Black Apple Notch Body with Aceternity HoverBorderGradient Rim */}
          <motion.nav
            aria-label="Primary Navigation"
            initial={false}
            animate={{
              width: targetWidth,
              height: targetHeight,
              borderBottomLeftRadius: bottomRadius,
              borderBottomRightRadius: bottomRadius,
            }}
            transition={activeTransition}
            style={{
              backgroundColor: NOTCH_FILL,
              borderTopLeftRadius: 0,
              borderTopRightRadius: 0,
              borderColor: rimStroke,
              transform: 'translateZ(0)',
              willChange: 'width, height',
            }}
            className={`relative overflow-hidden border-x border-b text-white transition-[border-color,box-shadow] duration-300 ease-out ${
              isOpen
                ? 'shadow-[0_20px_48px_-8px_rgba(0,0,0,0.96),0_6px_24px_-8px_rgba(0,85,255,0.32)]'
                : 'shadow-[0_14px_34px_-10px_rgba(0,0,0,0.95)]'
            }`}
          >
            {/* Aceternity HoverBorderGradient Rotating Border Layer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
              style={{ filter: 'blur(2px)' }}
            >
              <motion.div
                className="absolute inset-0 w-full h-full rounded-[inherit]"
                style={{ filter: 'blur(2px)' }}
                initial={{ background: RIM_MOVING_MAP[rimDirection] }}
                animate={{
                  background: isOpen
                    ? [RIM_MOVING_MAP[rimDirection], RIM_HIGHLIGHT]
                    : RIM_MOVING_MAP[rimDirection],
                }}
                transition={{ duration: 1.15, ease: 'linear' }}
              />
            </div>
            {/* Inner Pure Black Notch Mask */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[1.5px] bottom-[1.5px] top-0 z-[1] bg-black rounded-[inherit]"
            />

            <div className="relative z-10 w-full h-full">
            {!booted ? (
              <div className="w-full h-full flex items-center justify-center gap-2.5 px-4">
                <span aria-hidden="true" className="w-8 h-1 rounded-full bg-white/[0.14]" />
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#11141B] ring-1 ring-white/[0.14]"
                />
              </div>
            ) : (
              <div
                className={`relative w-full h-full flex items-center ${
                  dims.isCompactViewport ? 'px-2.5 gap-2' : 'px-3.5 gap-2.5'
                }`}
              >
                {/* Persistent Brand Icon -> Home (or tap to expand on touch devices) */}
                <button
                  type="button"
                  onClick={() => (isOpen ? handleNavigate('home') : setTappedOpen(true))}
                  aria-label={isOpen ? 'B/Stack Home' : 'Expand navigation menu'}
                  className="shrink-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <IslandBrandIcon isOpen={isOpen} compact={dims.isCompactViewport} />
                </button>

                {/* Overlapping Apple-smooth cross-morph slot */}
                <div className="relative flex-1 min-w-0 h-full flex items-center">
                  <AnimatePresence initial={false}>
                    {!isOpen ? (
                      <motion.button
                        key="island-label-collapsed"
                        type="button"
                        onClick={() => setTappedOpen(true)}
                        aria-expanded={false}
                        initial={{ opacity: 0, x: -6, scale: 0.96 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -8, scale: 0.95 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 flex items-center gap-2 cursor-pointer focus-visible:outline-none"
                      >
                        <span
                          className={`font-semibold tracking-[-0.02em] text-white whitespace-nowrap leading-none ${
                            dims.isCompactViewport ? 'text-[12.5px]' : 'text-[13px]'
                          }`}
                        >
                          B/Stack
                        </span>
                        <span aria-hidden="true" className="w-[1px] h-3 bg-white/[0.16] shrink-0" />
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shadow-[0_0_6px_#3B82F6] shrink-0 animate-pulse"
                        />
                        <div className="relative h-4 overflow-hidden flex items-center flex-1 min-w-0">
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                              key={activeSection}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={WINDOW_SPRING}
                              className={`font-medium text-[#9A9CA6] whitespace-nowrap leading-none truncate ${
                                dims.isCompactViewport ? 'text-[11.5px]' : 'text-[12px]'
                              }`}
                            >
                              {activeLabel}
                            </motion.span>
                          </AnimatePresence>
                        </div>
                      </motion.button>
                    ) : (
                      <motion.div
                        key="island-scroll-expanded"
                        initial={{ opacity: 0, x: -12, scale: 0.96 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -10, scale: 0.96 }}
                        transition={OPEN_SPRING}
                        className="absolute inset-0 flex items-center gap-0.5"
                      >
                        {/* Left Scroll Nudge */}
                        <button
                          type="button"
                          onClick={() => nudgeScroll(-1)}
                          aria-label="Scroll menu left"
                          tabIndex={canScrollLeft ? 0 : -1}
                          className={`h-5 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer ${
                            canScrollLeft
                              ? 'w-5 opacity-75 hover:opacity-100 text-white hover:bg-white/[0.08]'
                              : 'w-0 opacity-0 pointer-events-none overflow-hidden'
                          }`}
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>

                        {/* Responsive Left-to-Right Scrollable Strip with Sliding Glass Window */}
                        <div
                          ref={scrollTrackRef}
                          onScroll={syncScrollBounds}
                          onWheel={handleWheelScroll}
                          onPointerDown={handleTrackPointerDown}
                          onPointerMove={handleTrackPointerMove}
                          onPointerUp={handleTrackPointerEnd}
                          onPointerCancel={handleTrackPointerEnd}
                          onMouseLeave={() => setHoveredItemId(null)}
                          style={{
                            maskImage: maskGradient,
                            WebkitMaskImage: maskGradient,
                            WebkitOverflowScrolling: 'touch',
                          }}
                          className={`flex-1 min-w-0 flex items-center overflow-x-auto no-scrollbar scroll-smooth touch-pan-x overscroll-x-contain py-1 select-none ${
                            dims.isCompactViewport ? 'gap-1' : 'gap-1.5 justify-between'
                          }`}
                        >
                          {ISLAND_NAV_ITEMS.map((item, idx) => {
                            const isActive = activeSection === item.id;
                            const isWindowTarget = slidingWindowId === item.id;
                            return (
                              <motion.button
                                key={item.id}
                                type="button"
                                data-active={isActive}
                                initial={{ opacity: 0, x: -10, scale: 0.94 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                transition={{
                                  delay: 0.02 + idx * 0.022,
                                  ...OPEN_SPRING,
                                }}
                                whileHover={canHover ? { scale: 1.03 } : undefined}
                                whileTap={{ scale: 0.93 }}
                                onMouseEnter={() => {
                                  if (canHover) setHoveredItemId(item.id);
                                }}
                                onClick={() => handleNavigate(item.id)}
                                aria-current={isActive ? 'page' : undefined}
                                className={`relative rounded-full font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                                  dims.isCompactViewport
                                    ? 'px-2.5 py-1 text-[12px]'
                                    : 'px-3.5 py-1.5 text-[13px]'
                                } ${
                                  isWindowTarget || isActive
                                    ? 'text-white'
                                    : 'text-[#9A9CA6]'
                                }`}
                              >
                                {isWindowTarget && (
                                  <motion.span
                                    layoutId="iphone-island-sliding-window"
                                    transition={WINDOW_SPRING}
                                    className="absolute inset-0 rounded-full bg-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_10px_rgba(0,85,255,0.24)]"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="relative z-10">{item.label}</span>
                              </motion.button>
                            );
                          })}
                        </div>

                        {/* Right Scroll Nudge */}
                        <button
                          type="button"
                          onClick={() => nudgeScroll(1)}
                          aria-label="Scroll menu right"
                          tabIndex={canScrollRight ? 0 : -1}
                          className={`h-5 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer ${
                            canScrollRight
                              ? 'w-5 opacity-75 hover:opacity-100 text-white hover:bg-white/[0.08]'
                              : 'w-0 opacity-0 pointer-events-none overflow-hidden'
                          }`}
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
            </div>
          </motion.nav>

          {/* Right Concave Top Fillet */}
          <NotchEar side="right" strokeColor={rimStroke} />
        </motion.div>
      </div>
    </MotionConfig>
  );
}

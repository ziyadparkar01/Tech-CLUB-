import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, Project } from '../../data/club';
import { SpecularButton } from '../ui/SpecularButton';
import { ApeIconBtn, ApeIridescentBorder, ApeCloneLabel } from '../ApeIridescent';

interface BstackHeroProps {
  ready?: boolean;
  onNavigate?: (sectionId: string) => void;
  onAccentChange?: (color: string) => void;
}

const SLIDE_DURATION_MS = 5500;

function renderSlideVisual(proj: Project) {
  if (proj.imageUrl) {
    return (
      <img
        src={proj.imageUrl}
        alt={proj.title}
        draggable={false}
        className="w-full h-full object-cover select-none pointer-events-none"
      />
    );
  }
  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${proj.previewGradient} flex flex-col items-center justify-center p-6 text-center`}
    >
      <span
        className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest border border-white/20 mb-3"
        style={{ backgroundColor: `${proj.verticalColor}26`, color: '#FFFFFF' }}
      >
        {proj.vertical}
      </span>
      <div className="font-bstack-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
        {proj.title}
      </div>
      <div className="mt-2 text-xs text-white/75 max-w-[26ch]">{proj.metricHighlight}</div>
    </div>
  );
}

export default function BstackHero({
  ready = true,
  onNavigate,
  onAccentChange,
}: BstackHeroProps) {
  const slides = PROJECTS;
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  const dragStartRef = useRef<{ x: number; active: boolean }>({ x: 0, active: false });
  const activeSlide = slides[activeIdx] ?? slides[0];

  useEffect(() => {
    onAccentChange?.(activeSlide.verticalColor);
  }, [activeSlide.verticalColor, onAccentChange]);

  const stepSlide = useCallback(
    (delta: number) => {
      setActiveIdx((prev) => (prev + delta + slides.length) % slides.length);
      setProgress(0);
    },
    [slides.length]
  );

  // Auto-advance timer with smooth progress bar
  useEffect(() => {
    if (!ready || paused) return;
    let raf = 0;
    let last = performance.now();
    let elapsed = progress * SLIDE_DURATION_MS;

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      elapsed += dt;
      if (elapsed >= SLIDE_DURATION_MS) {
        elapsed = 0;
        setActiveIdx((prev) => (prev + 1) % slides.length);
        setProgress(0);
      } else {
        setProgress(elapsed / SLIDE_DURATION_MS);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, paused, activeIdx, slides.length]);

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
        aria-label="B/Stack — Featured Student Tech Builds"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="bstack-landing relative z-20 w-full min-h-[100svh] bg-transparent text-white flex flex-col justify-between overflow-hidden"
      >
        {/* Top Clearance for Dynamic Island Navbar */}
        <div className="h-[72px] sm:h-[84px] shrink-0" aria-hidden="true" />

        {/* Interactive 3D Curved Cylindrical Hero Carousel */}
        <div
          onPointerDown={(e) => {
            dragStartRef.current = { x: e.clientX, active: true };
          }}
          onPointerUp={(e) => {
            if (!dragStartRef.current.active) return;
            dragStartRef.current.active = false;
            const dx = e.clientX - dragStartRef.current.x;
            if (Math.abs(dx) > 40) {
              stepSlide(dx < 0 ? 1 : -1);
            }
          }}
          className="relative flex-1 flex items-center justify-center cursor-move select-none touch-pan-y py-4"
          style={{ perspective: '1280px' }}
        >
          <div
            className="relative w-full h-[270px] sm:h-[340px] lg:h-[390px] flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-4deg)' }}
          >
            {slides.map((proj, i) => {
              let offset = i - activeIdx;
              if (offset > slides.length / 2) offset -= slides.length;
              if (offset < -slides.length / 2) offset += slides.length;
              const abs = Math.abs(offset);
              const isCenter = offset === 0;
              const angle = offset * 38;
              const tx = offset * (abs === 1 ? 260 : 420);
              const tz = -abs * 180;
              const scale = isCenter ? 1 : Math.max(0.68, 1 - abs * 0.16);
              const opacity = isCenter ? 1 : Math.max(0.22, 0.72 - abs * 0.24);

              return (
                <motion.button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    if (isCenter) navigateTo('projects');
                    else {
                      setActiveIdx(i);
                      setProgress(0);
                    }
                  }}
                  animate={{
                    x: tx,
                    z: tz,
                    rotateY: -angle * 0.45,
                    scale,
                    opacity,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex: 20 - abs,
                    transformStyle: 'preserve-3d',
                  }}
                  aria-label={`Showcase ${proj.title}`}
                  className={`group absolute w-[250px] sm:w-[340px] lg:w-[440px] aspect-[16/10] rounded-2xl overflow-hidden border transition-shadow duration-500 cursor-pointer ${
                    isCenter
                      ? 'border-white/35 shadow-[0_32px_90px_rgba(0,0,0,0.85)]'
                      : 'border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.75)]'
                  }`}
                >
                  {renderSlideVisual(proj)}

                  {/* Iridescent ApeChain Rim on Active Center Panel */}
                  {isCenter && (
                    <ApeIridescentBorder rx={16} strokeWidth={2} className="opacity-85" />
                  )}

                  {/* Subtle Inner Shading on Side Panels */}
                  {!isCenter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-black/45"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Bottom ApeChain Hero HUD: Bottom-Left Info + Right Steppers & Thumbnails */}
        <div className="relative z-30 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-10 pt-2">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            {/* Bottom-Left Content Stack */}
            <div className="max-w-xl">
              {/* Status & Category Row */}
              <div className="flex items-center gap-2.5 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-[0.18em] text-white">
                  <span aria-hidden="true">🔥</span>
                  <span>HOT</span>
                </span>
                <span className="px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-[11px] font-medium text-white">
                  {activeSlide.badge} · {activeSlide.vertical}
                </span>
              </div>

              {/* Monumental Condensed Title with ApeChain Clip-Mask Reveal */}
              <div className="overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={activeSlide.id}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-65%', opacity: 0 }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="font-bstack-display font-black uppercase tracking-[-0.035em] leading-[0.95] text-[clamp(2.4rem,5.2vw,4.5rem)] text-white"
                  >
                    {activeSlide.title}
                  </motion.h1>
                </AnimatePresence>
              </div>

              {/* Uppercase Subtitle Description */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={`desc-${activeSlide.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-3 font-mono text-xs sm:text-[13px] uppercase tracking-[0.06em] text-white/80 leading-relaxed max-w-lg"
                >
                  {activeSlide.summary}
                </motion.p>
              </AnimatePresence>

              {/* Primary CTA with Iridescent Border + WebGL Specular Rim */}
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <div className="relative inline-flex rounded-full">
                  <ApeIridescentBorder rx={999} strokeWidth={2} />
                  <SpecularButton
                    size="md"
                    radius={999}
                    tint="#ffffff"
                    tintOpacity={0.95}
                    textColor="#0B0C10"
                    lineColor="#ffffff"
                    baseColor="#89D0FF"
                    onClick={() => navigateTo('projects')}
                    className="group font-mono text-xs font-bold uppercase tracking-[0.14em] shadow-[0_0_28px_rgba(255,255,255,0.45)]"
                  >
                    <span>Launch</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </SpecularButton>
                </div>

                <SpecularButton
                  size="md"
                  radius={999}
                  tint="#ffffff"
                  tintOpacity={0.05}
                  blur={10}
                  textColor="#f5f5f5"
                  lineColor="#67E8F9"
                  onClick={() => navigateTo('about')}
                  className="font-mono text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <span>Go Spotlight</span>
                </SpecularButton>
              </div>
            </div>

            {/* Right Controls: Circular Iridescent Steppers + 5 Thumbnail Progress Strip */}
            <div className="flex flex-col items-start lg:items-end gap-5">
              {/* Circular Triangle Stepper Buttons */}
              <div className="flex items-center gap-4">
                <ApeIconBtn
                  direction="prev"
                  onClick={() => stepSlide(-1)}
                  ariaLabel="Previous featured build"
                />
                <ApeIconBtn
                  direction="next"
                  onClick={() => stepSlide(1)}
                  ariaLabel="Next featured build"
                />
              </div>

              {/* See All Projects + 48x48 Thumbnails */}
              <div className="flex flex-col items-start lg:items-end gap-2.5">
                <button
                  type="button"
                  onClick={() => navigateTo('projects')}
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 hover:text-white cursor-pointer"
                >
                  <ApeCloneLabel text="SEE ALL PROJECTS" cloneClassName="text-[#89D0FF]" />
                  <span aria-hidden="true" className="text-[9px]">
                    ▶
                  </span>
                </button>

                <div className="flex items-center gap-2.5">
                  {slides.map((proj, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={`thumb-${proj.id}`}
                        type="button"
                        onClick={() => {
                          setActiveIdx(idx);
                          setProgress(0);
                        }}
                        aria-label={`Preview ${proj.title}`}
                        className={`relative w-12 h-12 rounded-lg overflow-hidden transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'border-2 border-white shadow-[0_0_24px_0_rgba(255,255,255,0.70)] scale-105'
                            : 'border border-white/25 opacity-60 hover:opacity-100'
                        }`}
                      >
                        {proj.imageUrl ? (
                          <img
                            src={proj.imageUrl}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div
                            className={`w-full h-full bg-gradient-to-br ${proj.previewGradient} flex items-center justify-center`}
                          >
                            <span className="font-mono text-[9px] font-bold text-white">
                              {proj.vertical.replace('B/', '')}
                            </span>
                          </div>
                        )}

                        {/* Active Slide Timer Bar */}
                        {isActive && (
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-[3px] bg-white/30"
                          >
                            <div
                              className="h-full bg-white origin-left"
                              style={{ transform: `scaleX(${progress})` }}
                            />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

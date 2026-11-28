import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface CircularCarouselItem {
  id?: string;
  src?: string;
  alt: string;
  title?: string;
  subtitle?: string;
  customContent?: React.ReactNode;
}

export interface CircularCarouselProps {
  items: CircularCarouselItem[];
  preset?: 'cylinder' | 'orbit' | 'wheel' | 'panorama';
  intro?: 'rise' | 'none';
  cardWidth?: number;
  aspectRatio?: number;
  speed?: number;
  captions?: boolean;
  gap?: number;
  tilt?: number;
  curve?: number;
  perspective?: number;
  autoplay?: 'drift' | 'step' | 'off';
  interval?: number;
  direction?: 'left' | 'right';
  momentum?: number;
  snap?: boolean;
  pauseOnHover?: boolean;
  focusOnClick?: boolean;
  draggable?: boolean;
  parallax?: number;
  stretch?: number;
  fadeColor?: string;
  depthFade?: number;
  innerShade?: number;
  cornerRadius?: number;
  onItemClick?: (item: CircularCarouselItem, index: number) => void;
}

function normalizeDeg(deg: number): number {
  let d = deg % 360;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return d;
}

export default function CircularCarousel({
  items,
  preset = 'cylinder',
  intro = 'rise',
  cardWidth = 216,
  aspectRatio = 1,
  speed = 14,
  captions = false,
  gap = 78,
  tilt = -5,
  curve = 1,
  perspective = 1280,
  autoplay = 'drift',
  interval = 3,
  direction = 'left',
  momentum = 0.6,
  snap = true,
  pauseOnHover = true,
  focusOnClick = true,
  draggable = true,
  parallax = 0.3,
  stretch = 0.5,
  fadeColor = '#000000',
  depthFade = 0.55,
  innerShade = 0.6,
  cornerRadius = 12,
  onItemClick,
}: CircularCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1024);
  const [angle, setAngle] = useState(0);
  const [introProgress, setIntroProgress] = useState(intro === 'rise' ? 0 : 1);
  const [isDragging, setIsDragging] = useState(false);

  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);

  const count = Math.max(1, items.length);
  const stepDeg = 360 / count;

  // Scale card width smoothly on narrow viewports so mobile & tablet fit cleanly
  const responsiveCardWidth = useMemo(() => {
    if (containerWidth < 460) return Math.min(cardWidth, Math.round(containerWidth * 0.48));
    if (containerWidth < 768) return Math.min(cardWidth, Math.round(containerWidth * 0.34));
    return cardWidth;
  }, [containerWidth, cardWidth]);

  const cardHeight = Math.round(responsiveCardWidth / Math.max(0.25, aspectRatio));
  const scaledGap = gap * (responsiveCardWidth / cardWidth);

  const radius = useMemo(() => {
    const circumference = count * (responsiveCardWidth + scaledGap);
    const baseRadius = circumference / (2 * Math.PI);
    return Math.max(180, baseRadius / Math.max(0.35, curve)) * (1 + stretch * 0.14);
  }, [count, responsiveCardWidth, scaledGap, curve, stretch]);

  // Measure container width responsively
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setContainerWidth(el.clientWidth || window.innerWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Rise intro animation
  useEffect(() => {
    if (intro !== 'rise') {
      setIntroProgress(1);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIntroProgress(1);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const durationMs = 750;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setIntroProgress(eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [intro]);

  // Step autoplay timer when autoplay === 'step'
  useEffect(() => {
    if (autoplay !== 'step') return;
    const dirSign = direction === 'left' ? -1 : 1;
    const id = window.setInterval(() => {
      if (pauseOnHover && hoveredRef.current) return;
      if (draggingRef.current) return;
      const base = targetAngleRef.current ?? angleRef.current;
      targetAngleRef.current = Math.round(base / stepDeg) * stepDeg + dirSign * stepDeg;
    }, Math.max(0.5, interval) * 1000);
    return () => window.clearInterval(id);
  }, [autoplay, interval, direction, pauseOnHover, stepDeg]);

  // Main 120fps physics & drift animation loop
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let last = performance.now();
    const dirSign = direction === 'left' ? -1 : 1;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!draggingRef.current) {
        if (targetAngleRef.current !== null) {
          const diff = targetAngleRef.current - angleRef.current;
          if (Math.abs(diff) < 0.08) {
            angleRef.current = targetAngleRef.current;
            targetAngleRef.current = null;
          } else {
            angleRef.current += diff * Math.min(1, dt * 8.5);
          }
        } else if (Math.abs(velocityRef.current) > 0.25) {
          angleRef.current += velocityRef.current * dt;
          const decay = Math.pow(0.06 + (1 - Math.min(0.95, momentum)) * 0.45, dt);
          velocityRef.current *= decay;
          if (Math.abs(velocityRef.current) <= 4 && snap && autoplay !== 'drift') {
            targetAngleRef.current = Math.round(angleRef.current / stepDeg) * stepDeg;
            velocityRef.current = 0;
          }
        } else {
          velocityRef.current = 0;
          if (
            autoplay === 'drift' &&
            !prefersReduced &&
            !(pauseOnHover && hoveredRef.current)
          ) {
            angleRef.current += dirSign * speed * dt;
          }
        }
      }

      setAngle(angleRef.current);
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [autoplay, direction, momentum, pauseOnHover, snap, speed, stepDeg]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggable) return;
      draggingRef.current = true;
      dragMovedRef.current = false;
      targetAngleRef.current = null;
      velocityRef.current = 0;
      lastXRef.current = e.clientX;
      lastTimeRef.current = performance.now();
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [draggable]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      const now = performance.now();
      const dx = e.clientX - lastXRef.current;
      const dt = Math.max(0.004, (now - lastTimeRef.current) / 1000);
      if (Math.abs(dx) > 2) dragMovedRef.current = true;
      const degDelta = (dx / Math.max(120, radius)) * (180 / Math.PI) * 1.15;
      angleRef.current += degDelta;
      velocityRef.current = (degDelta / dt) * momentum;
      lastXRef.current = e.clientX;
      lastTimeRef.current = now;
      setAngle(angleRef.current);
    },
    [momentum, radius]
  );

  const handlePointerUp = useCallback(() => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    if (snap && Math.abs(velocityRef.current) < 12) {
      targetAngleRef.current = Math.round(angleRef.current / stepDeg) * stepDeg;
    }
  }, [snap, stepDeg]);

  const handleCardClick = useCallback(
    (item: CircularCarouselItem, idx: number, relDeg: number) => {
      if (dragMovedRef.current) return;
      if (focusOnClick && Math.abs(relDeg) > 6) {
        targetAngleRef.current = angleRef.current - relDeg;
        velocityRef.current = 0;
        return;
      }
      onItemClick?.(item, idx);
    },
    [focusOnClick, onItemClick]
  );

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        if (draggingRef.current) handlePointerUp();
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full h-full overflow-hidden select-none touch-pan-y ${
        draggable ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
      }`}
      style={{
        perspective: `${perspective}px`,
        perspectiveOrigin: '50% 50%',
      }}
    >
      {/* Left & Right Atmospheric Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 z-20"
        style={{ background: `linear-gradient(to right, ${fadeColor}, transparent)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 z-20"
        style={{ background: `linear-gradient(to left, ${fadeColor}, transparent)` }}
      />

      {/* 3D Cylinder Stage */}
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt}deg)`,
        }}
      >
        {items.map((item, idx) => {
          const itemDeg = idx * stepDeg + angle;
          const relDeg = normalizeDeg(itemDeg);
          const rad = (relDeg * Math.PI) / 180;
          const cos = Math.cos(rad); // 1 at front, -1 at back
          const sin = Math.sin(rad);

          // Depth normalization: 1 = front center, 0 = far back
          const depthNorm = (cos + 1) / 2;
          const cardOpacity = Math.max(0.08, 1 - (1 - depthNorm) * depthFade * 1.15);
          const shadeOverlay = Math.max(0, (1 - depthNorm) * innerShade * 0.85);
          const riseY = (1 - introProgress) * (56 + (idx % 3) * 14);

          const transform =
            preset === 'panorama'
              ? `translate3d(${sin * radius * 0.92}px, ${riseY}px, ${(cos - 1) * radius * 0.5}px) rotateY(${-relDeg * 0.35}deg)`
              : preset === 'wheel'
                ? `translate3d(${sin * radius}px, ${(1 - cos) * 90 + riseY}px, ${(cos - 1) * 180}px) rotateZ(${relDeg * 0.25}deg)`
                : `translate3d(0, ${riseY}px, ${-radius}px) rotateY(${relDeg}deg) translateZ(${radius}px)`;

          const imgOffsetX = -sin * parallax * 28;

          return (
            <div
              key={`${item.id ?? item.title ?? 'item'}-${idx}`}
              onClick={() => handleCardClick(item, idx, relDeg)}
              style={{
                position: 'absolute',
                width: `${responsiveCardWidth}px`,
                transform,
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'visible',
                opacity: cardOpacity * introProgress,
                zIndex: Math.round(depthNorm * 100),
              }}
              className="group cursor-pointer will-change-transform"
            >
              <div
                style={{
                  width: `${responsiveCardWidth}px`,
                  height: `${cardHeight}px`,
                  borderRadius: `${cornerRadius}px`,
                }}
                className="relative overflow-hidden border border-white/[0.14] bg-[#0B0D14] shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-[1.03]"
              >
                {item.src ? (
                  <img
                    src={item.src}
                    alt={item.alt}
                    draggable={false}
                    className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-200"
                    style={{
                      transform: `scale(1.12) translate3d(${imgOffsetX}px, 0, 0)`,
                    }}
                  />
                ) : (
                  <div
                    className="w-full h-full pointer-events-none select-none"
                    style={{
                      transform: `translate3d(${imgOffsetX * 0.5}px, 0, 0)`,
                    }}
                  >
                    {item.customContent}
                  </div>
                )}

                {/* Cylindrical inner/back shade */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundColor: fadeColor,
                    opacity: shadeOverlay,
                  }}
                />
              </div>

              {captions && (item.title || item.subtitle) && (
                <div className="mt-2.5 text-center px-1">
                  {item.title && (
                    <div className="text-xs font-semibold text-white truncate">{item.title}</div>
                  )}
                  {item.subtitle && (
                    <div className="text-[11px] text-[#9A9CA6] truncate">{item.subtitle}</div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

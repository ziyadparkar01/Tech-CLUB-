import { useEffect, useRef, useState } from 'react';

interface FlyingRobotProps {
  launched: boolean;
}

interface Waypoint {
  p: number; // normalized page scroll 0..1
  x: number; // viewport width fraction (0..1)
  y: number; // viewport height fraction (0..1)
  scale: number;
  tilt: number; // base resting rotation (deg)
}

// Desktop flight choreography: starts center-stage in the hero, then gracefully
// weaves along an S-curve flight corridor down the entire landing page without obstructing copy.
const DESKTOP_PATH: Waypoint[] = [
  { p: 0.0, x: 0.5, y: 0.49, scale: 1.0, tilt: 0 },
  { p: 0.14, x: 0.83, y: 0.34, scale: 0.56, tilt: -7 },
  { p: 0.3, x: 0.86, y: 0.44, scale: 0.52, tilt: 5 },
  { p: 0.48, x: 0.12, y: 0.46, scale: 0.48, tilt: 9 },
  { p: 0.68, x: 0.87, y: 0.38, scale: 0.46, tilt: -8 },
  { p: 0.86, x: 0.13, y: 0.34, scale: 0.48, tilt: 7 },
  { p: 1.0, x: 0.84, y: 0.4, scale: 0.44, tilt: -4 },
];

// Compact/mobile flight path: stays centered in hero, then glides cleanly along upper flanks.
const MOBILE_PATH: Waypoint[] = [
  { p: 0.0, x: 0.5, y: 0.5, scale: 0.68, tilt: 0 },
  { p: 0.15, x: 0.82, y: 0.22, scale: 0.34, tilt: -8 },
  { p: 0.45, x: 0.18, y: 0.24, scale: 0.32, tilt: 8 },
  { p: 0.75, x: 0.82, y: 0.24, scale: 0.32, tilt: -7 },
  { p: 1.0, x: 0.5, y: 0.22, scale: 0.34, tilt: 0 },
];

function samplePath(path: Waypoint[], progress: number) {
  const p = Math.min(1, Math.max(0, progress));
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    if (p >= a.p && p <= b.p) {
      const span = Math.max(0.0001, b.p - a.p);
      const t = (p - a.p) / span;
      // Quintic smootherstep for silky C2-continuous flight curves
      const e = t * t * t * (t * (t * 6 - 15) + 10);
      return {
        x: a.x + (b.x - a.x) * e,
        y: a.y + (b.y - a.y) * e,
        scale: a.scale + (b.scale - a.scale) * e,
        tilt: a.tilt + (b.tilt - a.tilt) * e,
      };
    }
  }
  const last = path[path.length - 1];
  return { x: last.x, y: last.y, scale: last.scale, tilt: last.tilt };
}

/**
 * Full-landing-page flying 3D robot with precision-aligned 120fps blinking eyes.
 * Runs completely off React state inside a frame-rate-independent rAF loop writing
 * only GPU-composited transform/opacity values.
 */
export default function FlyingRobot({ launched }: FlyingRobotProps) {
  const [failed, setFailed] = useState(false);
  const rigRef = useRef<HTMLDivElement>(null);
  const thrusterRef = useRef<HTMLDivElement>(null);
  const launchedRef = useRef(launched);
  launchedRef.current = launched;

  useEffect(() => {
    const rig = rigRef.current;
    if (!rig) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    // Current smoothed flight physics state
    const cur = {
      x: vw * 0.5,
      y: vh * 0.68, // starts slightly below center so it swoops up on opening launch
      scale: 0.72,
      rot: -6,
      opacity: 0,
    };
    const mouse = { x: 0, y: 0 }; // normalized -1..1
    let lastTime = performance.now();
    let raf = 0;

    const refreshMetrics = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / Math.max(1, vw)) * 2 - 1;
      mouse.y = (e.clientY / Math.max(1, vh)) * 2 - 1;
    };

    const onResize = () => refreshMetrics();

    // Observe document height changes (e.g., images / sections settling)
    const ro = new ResizeObserver(refreshMetrics);
    ro.observe(document.documentElement);
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const isDesktop = vw >= 1024;
      const scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const targetWP = samplePath(isDesktop ? DESKTOP_PATH : MOBILE_PATH, scrollProgress);

      // Gentle autonomous figure-8 flying hover drift
      const t = now * 0.001;
      const driftAmpX = reduceMotion ? 0 : isDesktop ? 16 : 8;
      const driftAmpY = reduceMotion ? 0 : isDesktop ? 13 : 7;
      const driftX = Math.sin(t * 0.85) * driftAmpX + Math.sin(t * 0.37) * (driftAmpX * 0.45);
      const driftY = Math.cos(t * 1.18) * driftAmpY + Math.sin(t * 0.52) * (driftAmpY * 0.35);

      // Subtle curiosity lean toward pointer
      const cursorX = reduceMotion || !isDesktop ? 0 : mouse.x * 16;
      const cursorY = reduceMotion || !isDesktop ? 0 : mouse.y * 10;

      const isLaunched = launchedRef.current || reduceMotion;
      const targetX = targetWP.x * vw + driftX + cursorX;
      const targetY = (isLaunched ? targetWP.y * vh : vh * 0.66) + driftY + cursorY;
      const targetScale = isLaunched ? targetWP.scale : 0.72;
      const targetOpacity = isLaunched ? 1 : 0;

      // Frame-rate-independent exponential smoothing (silky at 60Hz, 120Hz, 144Hz, 240Hz)
      const posAlpha = reduceMotion ? 1 : 1 - Math.exp(-6.5 * dt);
      const scaleAlpha = reduceMotion ? 1 : 1 - Math.exp(-5.8 * dt);
      const opAlpha = reduceMotion ? 1 : 1 - Math.exp(-7.5 * dt);

      const prevX = cur.x;
      const prevY = cur.y;
      cur.x += (targetX - cur.x) * posAlpha;
      cur.y += (targetY - cur.y) * posAlpha;
      cur.scale += (targetScale - cur.scale) * scaleAlpha;
      cur.opacity += (targetOpacity - cur.opacity) * opAlpha;

      // Dynamic banking roll based on horizontal flight velocity
      const vx = (cur.x - prevX) / dt;
      const vy = (cur.y - prevY) / dt;
      const speed = Math.hypot(vx, vy);
      const bankTilt = Math.max(-18, Math.min(18, vx * 0.016));
      const hoverTilt = reduceMotion ? 0 : Math.sin(t * 0.95) * 2.2;
      const targetRot = targetWP.tilt + bankTilt + hoverTilt;
      cur.rot += (targetRot - cur.rot) * (reduceMotion ? 1 : 1 - Math.exp(-8 * dt));

      rig.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0) translate3d(-50%, -50%, 0) rotate(${cur.rot.toFixed(2)}deg) scale(${cur.scale.toFixed(4)})`;
      rig.style.opacity = cur.opacity.toFixed(3);

      // Subtle thruster pulse brightens gently while flying between sections
      if (thrusterRef.current) {
        const boost = Math.min(1, speed / 950);
        const pulse = 0.55 + Math.sin(t * 4.2) * 0.12 + boost * 0.35;
        thrusterRef.current.style.opacity = pulse.toFixed(3);
        thrusterRef.current.style.transform = `translate3d(-50%, 0, 0) scale(${(0.92 + boost * 0.28).toFixed(3)})`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  if (failed) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div
        ref={rigRef}
        className="absolute top-0 left-0 w-[clamp(270px,31vw,445px)] will-change-transform"
        style={{ opacity: 0, backfaceVisibility: 'hidden' }}
      >
        {/* Subtle anti-gravity thruster glow right under the bottom emitter */}
        <div
          ref={thrusterRef}
          className="pointer-events-none absolute left-1/2 bottom-[2%] w-[34%] h-[11%] rounded-full blur-md"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(168,255,214,0.75) 0%, rgba(25,220,132,0.28) 55%, transparent 100%)',
            transform: 'translate3d(-50%, 0, 0)',
          }}
        />

        <div className="relative w-full">
          <img
            src="/images/bstack-mascot.png"
            alt="Bstack flying 3D robot mascot"
            width={849}
            height={717}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="block w-full h-auto object-contain drop-shadow-[0_26px_44px_rgba(0,0,0,0.9)]"
          />

          {/* Precision-aligned 120fps blinking eyelid shutters & LED blink slits (849x717) */}
          <svg
            viewBox="0 0 849 717"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <filter id="flying-slit-glow" x="-40%" y="-200%" width="180%" height="500%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Left eye shutters */}
            <rect x="330" y="314" width="64" height="58" rx="14" fill="#010804" className="bstack-eyelid-top" />
            <rect x="330" y="366" width="64" height="58" rx="14" fill="#010804" className="bstack-eyelid-bottom" />

            {/* Right eye shutters */}
            <rect x="467" y="314" width="64" height="58" rx="14" fill="#010804" className="bstack-eyelid-top" />
            <rect x="467" y="366" width="64" height="58" rx="14" fill="#010804" className="bstack-eyelid-bottom" />

            {/* Glowing mint closed-eye slits at peak blink */}
            <rect
              x="343"
              y="366"
              width="38"
              height="6.5"
              rx="3.25"
              fill="#A8FFD6"
              filter="url(#flying-slit-glow)"
              className="bstack-blink-slit"
            />
            <rect
              x="480"
              y="366"
              width="38"
              height="6.5"
              rx="3.25"
              fill="#A8FFD6"
              filter="url(#flying-slit-glow)"
              className="bstack-blink-slit"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

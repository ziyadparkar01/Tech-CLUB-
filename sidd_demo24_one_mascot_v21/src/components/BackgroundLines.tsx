import { useMemo } from 'react';
import { MotionConfig, motion } from 'motion/react';

interface BackgroundLinesProps {
  className?: string;
  duration?: number;
}

const LINE_COLORS = [
  '#46A2FA',
  '#4EB6A2',
  '#E9779B',
  '#AE87F5',
  '#67E8F9',
  '#19DC84',
  '#3B82F6',
  '#F472B6',
  '#8B5CF6',
  '#38BDF8',
];

/**
 * Generates Aceternity-style radiating curved SVG paths fanning smoothly
 * across a 1440x900 canvas from the center-top/left/right quadrants.
 */
function buildRadiatingPaths(): string[] {
  const paths: string[] = [];
  const total = 22;
  const cx = 720;
  const cy = 440;

  for (let i = 0; i < total; i++) {
    const t = i / (total - 1);
    const angle = -Math.PI * 0.92 + t * Math.PI * 1.84;
    const rStart = 40 + (i % 3) * 18;
    const rEnd = 940;

    const sx = Math.round(cx + Math.cos(angle) * rStart);
    const sy = Math.round(cy + Math.sin(angle) * rStart);
    const ex = Math.round(cx + Math.cos(angle) * rEnd);
    const ey = Math.round(cy + Math.sin(angle) * rEnd);

    // Perpendicular wave bend so each ray curves organically like Aceternity BackgroundLines
    const perp = angle + (i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2);
    const bend1 = 90 + (i % 4) * 35;
    const bend2 = 110 + ((i + 2) % 4) * 30;

    const c1x = Math.round(cx + Math.cos(angle) * 310 + Math.cos(perp) * bend1);
    const c1y = Math.round(cy + Math.sin(angle) * 310 + Math.sin(perp) * bend1);
    const c2x = Math.round(cx + Math.cos(angle) * 630 - Math.cos(perp) * bend2);
    const c2y = Math.round(cy + Math.sin(angle) * 630 - Math.sin(perp) * bend2);

    paths.push(`M${sx} ${sy} C${c1x} ${c1y} ${c2x} ${c2y} ${ex} ${ey}`);
  }

  return paths;
}

export default function BackgroundLines({
  className = '',
  duration = 9,
}: BackgroundLinesProps) {
  const paths = useMemo(() => buildRadiatingPaths(), []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full opacity-90"
        >
          {/* Subtle static guide curves */}
          {paths.map((d, idx) => (
            <path
              key={`base-${idx}`}
              d={d}
              stroke="rgba(255, 255, 255, 0.055)"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          ))}

          {/* Animated glowing Aceternity traveling line pulses */}
          {paths.map((d, idx) => {
            const color = LINE_COLORS[idx % LINE_COLORS.length];
            const pathDuration = duration + (idx % 5) * 1.4;
            const pathDelay = (idx * 0.45) % 6;

            return (
              <motion.path
                key={`pulse-${idx}`}
                d={d}
                stroke={color}
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathOffset: [0, 1],
                  opacity: [0, 0.85, 0.85, 0],
                }}
                transition={{
                  duration: pathDuration,
                  delay: pathDelay,
                  repeat: Infinity,
                  repeatDelay: 0.8 + (idx % 3) * 0.6,
                  ease: 'easeInOut',
                }}
              />
            );
          })}
        </svg>

        {/* Soft radial mask so center content stays crisp and readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 62% at 50% 45%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.22) 55%, rgba(0,0,0,0.75) 100%)',
          }}
        />
      </div>
    </MotionConfig>
  );
}

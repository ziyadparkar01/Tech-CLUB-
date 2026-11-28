import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

type Direction = 'TOP' | 'LEFT' | 'BOTTOM' | 'RIGHT';

function cx(...classes: Array<string | undefined | false | null>) {
  return classes.filter(Boolean).join(' ');
}

export interface HoverBorderGradientProps extends Omit<React.AllHTMLAttributes<HTMLElement>, 'as'> {
  as?: React.ElementType;
  containerClassName?: string;
  className?: string;
  duration?: number;
  clockwise?: boolean;
  accentColor?: string;
  innerBgClassName?: string;
  children: React.ReactNode;
}

const DIRECTIONS: Direction[] = ['TOP', 'LEFT', 'BOTTOM', 'RIGHT'];

export function HoverBorderGradient({
  children,
  containerClassName,
  className,
  as: Tag = 'button',
  duration = 1.15,
  clockwise = true,
  accentColor = '#3984FF',
  innerBgClassName = 'bg-black',
  onMouseEnter,
  onMouseLeave,
  ...props
}: HoverBorderGradientProps) {
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState<Direction>('TOP');

  useEffect(() => {
    if (hovered) return;
    const interval = window.setInterval(() => {
      setDirection((prev) => {
        const idx = DIRECTIONS.indexOf(prev);
        const nextIdx = clockwise
          ? (idx - 1 + DIRECTIONS.length) % DIRECTIONS.length
          : (idx + 1) % DIRECTIONS.length;
        return DIRECTIONS[nextIdx];
      });
    }, duration * 1000);
    return () => window.clearInterval(interval);
  }, [hovered, duration, clockwise]);

  const movingMap: Record<Direction, string> = {
    TOP: `radial-gradient(24% 55% at 50% 0%, ${accentColor} 0%, rgba(57, 132, 255, 0) 100%)`,
    LEFT: `radial-gradient(18% 46% at 0% 50%, ${accentColor} 0%, rgba(57, 132, 255, 0) 100%)`,
    BOTTOM: `radial-gradient(24% 55% at 50% 100%, ${accentColor} 0%, rgba(57, 132, 255, 0) 100%)`,
    RIGHT: `radial-gradient(18% 46% at 100% 50%, ${accentColor} 0%, rgba(57, 132, 255, 0) 100%)`,
  };

  const highlight = `radial-gradient(85% 185% at 50% 50%, ${accentColor} 0%, rgba(255, 255, 255, 0) 100%)`;

  return (
    <Tag
      onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
        setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
        setHovered(false);
        onMouseLeave?.(e);
      }}
      className={cx(
        'relative inline-flex rounded-full border border-white/[0.12] bg-black/40 hover:bg-white/[0.04] transition-colors duration-300 items-center justify-center overflow-visible p-[1.5px] w-fit',
        containerClassName
      )}
      {...props}
    >
      <div
        className={cx(
          'relative z-10 w-auto flex items-center justify-center rounded-[inherit]',
          className
        )}
      >
        {children}
      </div>

      {/* Rotating radial gradient border layer */}
      <div
        aria-hidden="true"
        className="flex-none inset-0 overflow-hidden absolute z-0 rounded-[inherit] pointer-events-none"
        style={{ filter: 'blur(2px)' }}
      >
        <motion.div
          className="absolute inset-0 h-full w-full rounded-[inherit]"
          style={{ filter: 'blur(2px)' }}
          initial={{ background: movingMap[direction] }}
          animate={{
            background: hovered
              ? [movingMap[direction], highlight]
              : movingMap[direction],
          }}
          transition={{ duration, ease: 'linear' }}
        />
      </div>

      {/* Inner mask leaving a crisp glowing gradient border */}
      <div
        aria-hidden="true"
        className={cx(
          'absolute z-[1] flex-none inset-[1.5px] rounded-[inherit] pointer-events-none',
          innerBgClassName
        )}
      />
    </Tag>
  );
}

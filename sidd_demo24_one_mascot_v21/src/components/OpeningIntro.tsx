import { useEffect, useRef, useState } from 'react';
import { BstackMark } from './bstack/BstackNavbar';

interface OpeningIntroProps {
  onComplete: () => void;
}

/**
 * Sleek, 120fps GPU-composited opening sequence on solid black.
 * Plays once per session and hands off smoothly into the hero reveal & flying robot launch.
 */
export default function OpeningIntro({ onComplete }: OpeningIntroProps) {
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'enter';
  });
  const completedRef = useRef(false);

  const notifyComplete = () => {
    if (!completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  };

  useEffect(() => {
    if (phase === 'done') {
      notifyComplete();
      return;
    }
    if (phase === 'enter') {
      const timer = window.setTimeout(() => {
        setPhase('exit');
        notifyComplete();
      }, 1100);
      return () => window.clearTimeout(timer);
    }
    if (phase === 'exit') {
      const timer = window.setTimeout(() => {
        setPhase('done');
      }, 650);
      return () => window.clearTimeout(timer);
    }
  }, [phase]);

  if (phase === 'done') return null;

  const isExiting = phase === 'exit';

  return (
    <div
      onClick={() => {
        if (!isExiting) {
          setPhase('exit');
          notifyComplete();
        }
      }}
      aria-hidden={isExiting}
      className={`fixed inset-0 z-[80] bg-black flex flex-col items-center justify-center select-none transition-[transform,opacity] duration-[620ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isExiting ? 'opacity-0 scale-[1.04] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{ willChange: 'transform, opacity' }}
    >
      <div className="flex flex-col items-center px-6 text-center">
        {/* Emblem + Wordmark Lockup */}
        <div className="flex items-center gap-3.5 animate-opening-logo">
          <BstackMark className="w-10 h-10 sm:w-12 sm:h-12 shrink-0" />
          <span className="font-bstack-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-white leading-none">
            B<span className="text-[#19DC84]">/</span>STACK
          </span>
        </div>

        {/* Crisp mint progress sweep line */}
        <div className="mt-6 w-48 sm:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-[#D633A8] via-[#19DC84] to-[#B4F6CE] origin-left animate-opening-bar" />
        </div>

        {/* Clean institution label */}
        <p className="mt-4 font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#9CA3AF] animate-opening-sub">
          Bosscoder School of Technology
        </p>
      </div>
    </div>
  );
}

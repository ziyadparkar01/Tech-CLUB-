import { useEffect, useRef, useState } from 'react';
import { BstackMark } from './bstack/BstackNavbar';

interface OpeningIntroProps {
  onComplete: () => void;
}

/**
 * ApeChain-inspired #0054FA bright blue preloader with crisp white boxed wordmark
 * and smooth upward curtain exit into the Hero.
 */
export default function OpeningIntro({ onComplete }: OpeningIntroProps) {
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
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
      }, 900);
      return () => window.clearTimeout(timer);
    }
    if (phase === 'exit') {
      const timer = window.setTimeout(() => {
        setPhase('done');
      }, 550);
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
      className={`fixed inset-0 z-[80] bg-[#0054FA] flex flex-col items-center justify-center select-none transition-[transform,opacity] duration-[540ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isExiting ? '-translate-y-full opacity-95 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
      style={{ willChange: 'transform, opacity' }}
    >
      {/* Subtle Concentric Blueprint Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,0.28) 0 1px, transparent 1px 44px)',
        }}
      />

      {/* Crisp White Boxed Logo matching ApeChain Splash */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="animate-opening-logo inline-flex items-center gap-3 px-5 py-3 border-2 border-white bg-[#0054FA] shadow-[0_18px_48px_rgba(0,0,0,0.25)]">
          <BstackMark className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
          <span className="font-bstack-display font-black text-2xl sm:text-4xl tracking-[-0.03em] text-white uppercase leading-none">
            B/STACK
          </span>
        </div>

        <p className="animate-opening-sub mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-white/85">
          Bosscoder School of Technology
        </p>
      </div>
    </div>
  );
}

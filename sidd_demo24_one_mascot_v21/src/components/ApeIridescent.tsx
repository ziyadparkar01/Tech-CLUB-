import React, { useId } from 'react';

/**
 * ApeChain's signature 4-stop iridescent gradient rim (#A281FF -> #EB8280 -> #EBBF9A -> #89D0FF)
 * rendered as a soft-blurred SVG border overlay.
 */
export function ApeIridescentBorder({
  rx = 999,
  strokeWidth = 2,
  className = '',
}: {
  rx?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ape-grad-${uid}`;
  const blurId = `ape-blur-${uid}`;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute -inset-[3px] w-[calc(100%+6px)] h-[calc(100%+6px)] overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="10%" stopColor="#A281FF" />
          <stop offset="33%" stopColor="#EB8280" />
          <stop offset="66%" stopColor="#EBBF9A" />
          <stop offset="90%" stopColor="#89D0FF" />
        </linearGradient>
        <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect
        x="3"
        y="3"
        width="calc(100% - 6px)"
        height="calc(100% - 6px)"
        rx={rx}
        ry={rx}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth={strokeWidth}
        filter={`url(#${blurId})`}
      />
    </svg>
  );
}

/**
 * ApeChain circular translucent arrow stepper button (UIBtnIcon_primary)
 * with iridescent SVG ring border.
 */
export function ApeIconBtn({
  direction,
  onClick,
  ariaLabel,
  className = '',
}: {
  direction: 'prev' | 'next';
  onClick: () => void;
  ariaLabel: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ape-ring-${uid}`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`group relative w-12 h-12 rounded-full bg-black/45 backdrop-blur-md flex items-center justify-center text-white cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 ${className}`}
    >
      <svg
        viewBox="0 0 64 64"
        className="pointer-events-none absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] opacity-80 group-hover:opacity-100 transition-opacity"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="10%" stopColor="#A281FF" />
            <stop offset="33%" stopColor="#EB8280" />
            <stop offset="66%" stopColor="#EBBF9A" />
            <stop offset="90%" stopColor="#89D0FF" />
          </linearGradient>
        </defs>
        <circle
          cx="32"
          cy="32"
          r="24"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          className="drop-shadow-[0_0_8px_rgba(162,129,255,0.55)]"
        />
      </svg>

      {/* Triangle icon matching ApeChain's left/right steppers */}
      <svg
        width="12"
        height="14"
        viewBox="0 0 12 14"
        fill="currentColor"
        aria-hidden="true"
        className={direction === 'prev' ? 'rotate-180 -translate-x-[1px]' : 'translate-x-[1px]'}
      >
        <path d="M2 1.5L11 7L2 12.5V1.5Z" />
      </svg>
    </button>
  );
}

/**
 * ApeChain kinetic clone text wrapper: slides a colored duplicate label up on hover.
 */
export function ApeCloneLabel({
  text,
  cloneClassName = 'text-[#0054FA]',
  className = '',
}: {
  text: string;
  cloneClassName?: string;
  className?: string;
}) {
  return (
    <span className={`ape-clone-trigger ${className}`}>
      <span className="ape-clone-main">{text}</span>
      <span aria-hidden="true" className={`ape-clone-copy ${cloneClassName}`}>
        {text}
      </span>
    </span>
  );
}

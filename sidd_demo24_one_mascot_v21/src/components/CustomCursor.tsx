import { useEffect, useState, useRef } from 'react';

interface ScribblePoint {
  id: number;
  x: number;
  y: number;
  created: number;
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  // The animated cursor only exists inside the Events section; everywhere else the normal cursor is used.
  const [active, setActive] = useState(false);
  const [cursorType, setCursorType] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Coords refs
  const mouseX = useRef(-100);
  const mouseY = useRef(-100);
  const ringX = useRef(-100);
  const ringY = useRef(-100);
  const reqId = useRef<number | null>(null);

  // Scribble points for pencil mode
  const [scribbles, setScribbles] = useState<ScribblePoint[]>([]);
  const lastScribbleTime = useRef(0);

  const activeRef = useRef(false);
  const cursorTypeRef = useRef<string | null>(null);
  const isPointerRef = useRef(false);
  const hasScribblesRef = useRef(false);

  useEffect(() => {
    // Check if touch device
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (hasTouch) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let lastTime = performance.now();

    const animateRing = (now: number) => {
      const dt = Math.min(32, Math.max(1, now - lastTime));
      lastTime = now;
      // Frame-rate-independent exponential smoothing (silky at 60Hz, 120Hz, 240Hz)
      const alpha = 1 - Math.exp(-16 * (dt / 1000));
      ringX.current += (mouseX.current - ringX.current) * alpha;
      ringY.current += (mouseY.current - ringY.current) * alpha;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.current.toFixed(2)}px, ${ringY.current.toFixed(2)}px, 0)`;
      }

      if (activeRef.current) {
        reqId.current = requestAnimationFrame(animateRing);
      } else {
        reqId.current = null;
      }
    };

    const startRingLoop = () => {
      if (reqId.current === null) {
        lastTime = performance.now();
        reqId.current = requestAnimationFrame(animateRing);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const inEvents = !!target.closest('#events');
      if (inEvents !== activeRef.current) {
        activeRef.current = inEvents;
        setActive(inEvents);
        if (inEvents) {
          ringX.current = e.clientX;
          ringY.current = e.clientY;
          startRingLoop();
        }
      }

      if (!inEvents) {
        if (cursorTypeRef.current !== null) {
          cursorTypeRef.current = null;
          setCursorType(null);
        }
        return;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      const nextType = cursorEl ? cursorEl.getAttribute('data-cursor') : null;
      if (nextType !== cursorTypeRef.current) {
        cursorTypeRef.current = nextType;
        setCursorType(nextType);
      }

      const clickable = !!target.closest('button, a, input, select, textarea, [role="button"]');
      if (clickable !== isPointerRef.current) {
        isPointerRef.current = clickable;
        setIsPointer(clickable);
      }

      const magneticEl = target.closest('[data-magnetic]') as HTMLElement | null;
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const deltaX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const deltaY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        magneticEl.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0)`;
      }

      if (nextType === 'pencil') {
        const now = Date.now();
        if (now - lastScribbleTime.current > 35) {
          lastScribbleTime.current = now;
          hasScribblesRef.current = true;
          setScribbles((prev) => [
            ...prev.slice(-24),
            { id: Math.random(), x: e.clientX, y: e.clientY, created: now },
          ]);
        }
      }
    };

    const resetMagnetics = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const magneticEl = target?.closest('[data-magnetic]') as HTMLElement | null;
      if (magneticEl) {
        magneticEl.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    const onScroll = () => {
      if (cursorTypeRef.current !== null) {
        cursorTypeRef.current = null;
        setCursorType(null);
      }
    };

    const onMouseLeaveWindow = () => {
      if (cursorTypeRef.current !== null) {
        cursorTypeRef.current = null;
        setCursorType(null);
      }
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const onMouseEnterWindow = () => {
      if (dotRef.current) dotRef.current.style.opacity = '1';
      if (ringRef.current) ringRef.current.style.opacity = '1';
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseout', resetMagnetics, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onMouseLeaveWindow);
    document.addEventListener('mouseenter', onMouseEnterWindow);

    const scribbleCleanup = setInterval(() => {
      if (!hasScribblesRef.current) return;
      const now = Date.now();
      setScribbles((prev) => {
        const next = prev.filter((p) => now - p.created < 1400);
        if (next.length === 0) hasScribblesRef.current = false;
        return next.length === prev.length ? prev : next;
      });
    }, 250);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseout', resetMagnetics);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
      document.removeEventListener('mouseenter', onMouseEnterWindow);
      if (reqId.current !== null) cancelAnimationFrame(reqId.current);
      clearInterval(scribbleCleanup);
    };
  }, []);

  if (!enabled || !active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {/* Scribble fading trails in Projects / About */}
      {scribbles.map((p) => {
        const age = (Date.now() - p.created) / 1400;
        const opacity = Math.max(0, 1 - age);
        return (
          <div
            key={p.id}
            className="absolute rounded-full pointer-events-none bg-[#67E8F9]"
            style={{
              left: p.x - 2,
              top: p.y - 2,
              width: 4,
              height: 4,
              opacity: opacity * 0.5,
              transform: `scale(${1 + age * 1.5})`,
              transition: 'opacity 0.2s',
            }}
          />
        );
      })}

      {/* Center sharp dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1.5 -mt-1.5 w-3 h-3 rounded-full bg-[#67E8F9] pointer-events-none transition-transform duration-75 ease-out shadow-[0_0_8px_rgba(221,235,107,0.8)]"
        style={{
          display: cursorType === 'rocket' || cursorType === 'pencil' || cursorType === 'wave' ? 'none' : 'block',
        }}
      />

      {/* Trailing ring & context bubbles */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none -ml-4 -mt-4 transition-[width,height,opacity] duration-200"
      >
        {/* Default / Pointer ring */}
        {!cursorType && (
          <div
            className={`rounded-full border border-[#67E8F9]/60 transition-[width,height,transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
              isPointer ? 'w-12 h-12 -ml-2 -mt-2 bg-[#67E8F9]/15 scale-110' : 'w-8 h-8 scale-100'
            }`}
          />
        )}

        {/* View bubble on project cards */}
        {cursorType === 'view' && (
          <div className="flex items-center justify-center w-14 h-14 -ml-3 -mt-3 rounded-full bg-[#378ADD] text-[#06050E] font-mono text-xs font-bold shadow-lg scale-110 animate-wobble-subtle">
            VIEW
          </div>
        )}

        {/* Flip bubble on team cards */}
        {cursorType === 'flip' && (
          <div className="flex items-center justify-center w-14 h-14 -ml-3 -mt-3 rounded-full bg-[#67E8F9] text-[#0B0A16] font-mono text-xs font-bold shadow-lg scale-110">
            FLIP ↺
          </div>
        )}

        {/* Rocket cursor over event ticket */}
        {cursorType === 'rocket' && (
          <div className="flex items-center justify-center -ml-2 -mt-2 text-2xl filter drop-shadow-[0_0_8px_rgba(232,87,42,0.8)]">
            🚀
          </div>
        )}

        {/* Pencil cursor in projects/about */}
        {cursorType === 'pencil' && (
          <div className="flex items-center justify-center -ml-2 -mt-2 text-2xl filter drop-shadow-[0_0_6px_rgba(221,235,107,0.8)] transform -rotate-45">
            ✏️
          </div>
        )}

        {/* Open bubble cursor */}
        {cursorType === 'open' && (
          <div className="flex items-center justify-center w-14 h-14 -ml-3 -mt-3 rounded-full bg-[#67E8F9] text-[#0B0A16] font-mono text-xs font-black shadow-lg scale-110 animate-wobble-subtle">
            OPEN ↗
          </div>
        )}

        {/* Wave cursor over people */}
        {cursorType === 'wave' && (
          <div className="flex items-center justify-center -ml-2 -mt-2 text-2xl filter drop-shadow-[0_0_6px_rgba(127,119,221,0.8)]">
            👋
          </div>
        )}
      </div>
    </div>
  );
}

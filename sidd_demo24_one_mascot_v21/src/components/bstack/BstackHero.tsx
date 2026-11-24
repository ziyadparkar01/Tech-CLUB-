import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BstackMark } from './BstackNavbar';

interface BstackHeroProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  ready?: boolean;
}

const LANDING_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'verticals', label: 'Verticals' },
  { id: 'projects', label: 'Projects' },
  { id: 'events', label: 'Events' },
  { id: 'team', label: 'Crew' },
];

const MARQUEE_ITEMS = [
  'BOSSCODER SCHOOL OF TECHNOLOGY',
  'B/ALGO',
  'B/UILD',
  'B/HACK',
  'B/DEV',
  'CODING',
  'INNOVATION',
  'COLLABORATION',
  'COMMUNITY',
];

function KineticWord({
  text,
  ready,
  baseDelayMs = 0,
  stepMs = 34,
}: {
  text: string;
  ready: boolean;
  baseDelayMs?: number;
  stepMs?: number;
}) {
  return (
    <>
      {text.split('').map((char, idx) =>
        char === ' ' ? (
          <span key={idx} className="inline-block w-[0.26em]">
            &nbsp;
          </span>
        ) : (
          <span
            key={idx}
            className={ready ? 'animate-bstack-char' : 'inline-block opacity-0'}
            style={ready ? { animationDelay: `${baseDelayMs + idx * stepMs}ms` } : undefined}
          >
            {char}
          </span>
        )
      )}
    </>
  );
}

export default function BstackHero({ activeSection, onNavigate, ready = true }: BstackHeroProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <section
      id="home"
      aria-label="Bosscoder School of Technology Tech Club Hero"
      className="bstack-landing relative z-20 w-full min-h-[100svh] bg-[#000000] text-white flex flex-col justify-between overflow-x-clip"
    >
      {/* Top Navigation Bar */}
      <header
        className={`relative z-30 w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          ready ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] sm:h-[76px] flex items-center justify-between gap-6 sm:gap-8">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="inline-flex items-center gap-2.5 text-white hover:opacity-85 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D633A8] rounded-lg"
            aria-label="Bstack Home"
          >
            <BstackMark className="w-7 h-7 shrink-0" />
            <span className="font-bstack-display font-extrabold text-[21px] tracking-[-0.03em] leading-none">
              Bstack
            </span>
          </button>

          {/* Centered Floating Dark Pill Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 bg-[#111216] rounded-full p-1.5 border border-white/[0.08]"
          >
            {LANDING_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`px-4 py-1.5 rounded-full text-[13.5px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D633A8] ${
                    isActive
                      ? 'bg-[#B4F6CE] text-[#0A0B0E] font-semibold'
                      : 'text-[#A1A6B3] hover:text-white font-medium'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNav('join')}
              className="px-5 py-2.5 rounded-[12px] bg-[#D633A8] hover:bg-[#BA2690] active:scale-[0.98] text-white text-[13.5px] font-semibold tracking-[-0.01em] transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 shadow-[0_8px_24px_-6px_rgba(214,51,168,0.55)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D633A8]"
            >
              Join Club
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-11 h-11 rounded-xl bg-[#111216] border border-white/[0.1] flex items-center justify-center text-white cursor-pointer active:scale-95 transition-transform duration-150"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/[0.08] bg-[#0B0C0F] px-5 py-4 shadow-2xl">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
              {LANDING_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-[15px] transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#B4F6CE] text-[#0A0B0E] font-semibold'
                        : 'text-[#B4BAC8] hover:bg-white/[0.06] hover:text-white font-medium'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNav('join')}
                className="mt-2 w-full py-3 rounded-xl bg-[#D633A8] hover:bg-[#BA2690] text-white text-[15px] font-semibold text-center transition-colors duration-150 cursor-pointer"
              >
                Join Club
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Hero Composition */}
      <div className="relative w-full flex-1 flex flex-col justify-center py-8 sm:py-10">
        <div className="relative w-full">
          {/* Top Row: (01) + Split Display Headline Top-Left */}
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-14">
            <div className="relative">
              <div className="flex items-start gap-4 sm:gap-8 lg:gap-14">
                <span
                  className={`font-mono text-[13px] font-medium text-[#9CA3AF] pt-2 sm:pt-3 shrink-0 select-none transition-opacity duration-500 ${
                    ready ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  (01)
                </span>
                <h1
                  aria-label="Student Tech Club — Bosscoder School of Technology"
                  className="font-bstack-display font-extrabold uppercase text-white tracking-[-0.045em] leading-[0.9] text-[clamp(2.75rem,7.2vw,6.8rem)] select-none"
                >
                  <span aria-hidden="true" className="block pl-2 sm:pl-10 lg:pl-16">
                    <KineticWord text="STUDENT" ready={ready} baseDelayMs={40} stepMs={34} />
                  </span>
                </h1>
              </div>
              <div
                aria-hidden="true"
                className="font-bstack-display font-extrabold uppercase text-white tracking-[-0.045em] leading-[0.9] text-[clamp(2.75rem,7.2vw,6.8rem)] mt-1 select-none"
              >
                <KineticWord text="TECH CLUB" ready={ready} baseDelayMs={220} stepMs={34} />
              </div>
            </div>
          </div>

          {/* Mobile breathing space for the centered flying robot */}
          <div className="lg:hidden h-36 sm:h-44" aria-hidden="true" />

          {/* Full-Width Horizontal Scrolling Marquee Strip */}
          <div
            className={`relative z-10 w-full bg-[#0A0B0E] border-y border-white/[0.08] overflow-hidden transition-opacity duration-700 ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10 bg-gradient-to-r from-black to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10 bg-gradient-to-l from-black to-transparent"
            />

            <div className="animate-bstack-marquee py-4 sm:py-5 text-[12px] sm:text-[13px] tracking-[0.08em] text-[#9CA3AF]">
              {[0, 1].map((loopIdx) => (
                <div
                  key={loopIdx}
                  aria-hidden={loopIdx === 1}
                  className="flex items-center shrink-0 gap-8 sm:gap-12 pr-8 sm:pr-12"
                >
                  {MARQUEE_ITEMS.map((label) => (
                    <div
                      key={`${loopIdx}-${label}`}
                      className="flex items-center gap-8 sm:gap-12 whitespace-nowrap"
                    >
                      <span className="font-bstack-display font-semibold text-white/90">
                        {label}
                      </span>
                      <span aria-hidden="true" className="text-[#19DC84] font-semibold">
                        /
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Row: Clean Club Intro (Left) & Split Display Lockup (Right) */}
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 lg:pt-16">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-10">
              {/* Bottom-Left Bosscoder School of Technology Tech Club Intro */}
              <div
                className={`relative z-10 max-w-[380px] lg:max-w-[355px] xl:max-w-[400px] ${
                  ready ? 'animate-bstack-fade-up' : 'opacity-0'
                }`}
                style={ready ? { animationDelay: '360ms' } : undefined}
              >
                <p className="font-hand font-semibold text-[26px] sm:text-[31px] leading-[1.18] text-white">
                  Bosscoder School of Technology&apos;s student tech club.
                </p>
                <p className="font-hand font-medium text-[21px] sm:text-[24px] leading-[1.3] text-[#B4BAC8] mt-1.5">
                  Just coders, makers &amp; friends building real things together.
                </p>
              </div>

              {/* Bottom-Right Giant Display Lockup */}
              <div
                aria-hidden="true"
                className="text-left lg:text-right font-bstack-display font-extrabold uppercase text-white tracking-[-0.045em] leading-[0.9] text-[clamp(2.75rem,7.2vw,6.8rem)] select-none"
              >
                <span className="block">
                  <KineticWord text="BUILDERS" ready={ready} baseDelayMs={320} stepMs={32} />
                </span>
                <span className="block mt-1">
                  <KineticWord text="COLLECTIVE" ready={ready} baseDelayMs={500} stepMs={30} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

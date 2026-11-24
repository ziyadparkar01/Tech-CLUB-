import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface BstackNavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'verticals', label: 'Verticals' },
  { id: 'projects', label: 'Projects' },
  { id: 'events', label: 'Events' },
  { id: 'crew', label: 'Crew' },
];

export function BstackMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2.5L28 9.4V22.6L16 29.5L4 22.6V9.4L16 2.5Z"
        fill="#D633A8"
      />
      <path
        d="M16 2.5L28 9.4L16 16.2L4 9.4L16 2.5Z"
        fill="#EA59C2"
      />
      <path
        d="M16 16.2L28 9.4V22.6L16 29.5V16.2Z"
        fill="#B6228C"
      />
      <path
        d="M16 10.2L21.5 13.4V19.6L16 22.8L10.5 19.6V13.4L16 10.2Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
    </svg>
  );
}

export default function BstackNavbar({ activeSection, onNavigate }: BstackNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F4F5F7]/90 backdrop-blur-md">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="inline-flex items-center gap-2.5 text-[#0D0E12] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D633A8] rounded-lg"
          aria-label="Bstack Home"
        >
          <BstackMark className="w-7 h-7 shrink-0" />
          <span className="font-display font-extrabold text-[21px] tracking-[-0.03em] leading-none">
            Bstack
          </span>
        </button>

        {/* Zone 2: Centered Floating Capsule Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 bg-white rounded-full p-1.5 shadow-[0_2px_16px_rgba(13,14,18,0.045)] border border-black/[0.04]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`px-4 py-1.5 rounded-full text-[13.5px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D633A8] ${
                  isActive
                    ? 'bg-[#B4F6CE] text-[#0D0E12] font-semibold'
                    : 'text-[#4B505E] hover:text-[#0D0E12] font-medium'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('join')}
            className="px-5 py-2.5 rounded-[12px] bg-[#D633A8] hover:bg-[#BA2690] text-white text-[13.5px] font-semibold tracking-[-0.01em] transition-colors duration-150 whitespace-nowrap shrink-0 shadow-[0_6px_18px_-6px_rgba(214,51,168,0.55)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D633A8]"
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
          className="md:hidden w-11 h-11 rounded-xl bg-white border border-black/[0.06] flex items-center justify-center text-[#0D0E12] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-black/[0.06] bg-white px-5 py-4 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-[15px] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#B4F6CE] text-[#0D0E12] font-semibold'
                      : 'text-[#3F4452] hover:bg-[#F4F5F7] font-medium'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('join')}
              className="mt-2 w-full py-3 rounded-xl bg-[#D633A8] hover:bg-[#BA2690] text-white text-[15px] font-semibold text-center transition-colors cursor-pointer"
            >
              Join Club
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

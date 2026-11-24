import { useState } from 'react';
import { ArrowUpRight, Cpu, Code2, Flame, Globe } from 'lucide-react';
import { VERTICALS, type Vertical } from '../../data/club';

interface BstackVerticalsProps {
  onSelectVerticalProjects: (verticalId: Vertical['id']) => void;
}

const VERTICAL_ORDER: Vertical['id'][] = ['B/Algo', 'B/Uild', 'B/Hack', 'B/Dev'];

const VERTICAL_ICONS: Record<Vertical['id'], typeof Cpu> = {
  'B/Algo': Code2,
  'B/Uild': Cpu,
  'B/Hack': Flame,
  'B/Dev': Globe,
};

export default function BstackVerticals({ onSelectVerticalProjects }: BstackVerticalsProps) {
  const [selectedId, setSelectedId] = useState<Vertical['id']>('B/Uild');
  const activeVertical = VERTICALS[selectedId];
  const ActiveIcon = VERTICAL_ICONS[selectedId];

  return (
    <section
      id="verticals"
      aria-label="Engineering Verticals"
      className="w-full py-16 md:py-24"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] text-[#5B606E] mb-3">
              <span className="font-mono text-[#0D0E12] font-medium">(02)</span>
              <span aria-hidden="true">/</span>
              <span>Four specialized tracks at Bosscoder School of Technology</span>
            </div>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.05] tracking-[-0.035em] text-[#0D0E12] [text-wrap:balance]">
              Four engineering verticals, one campus collective.
            </h2>
          </div>

          {/* Interactive Track Selector (white pill with mint active tab matching navbar) */}
          <div
            role="tablist"
            aria-label="Select a Bstack vertical"
            className="inline-flex items-center gap-1 bg-white rounded-full p-1.5 border border-black/[0.05] shadow-[0_2px_14px_rgba(13,14,18,0.04)] self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {VERTICAL_ORDER.map((id) => {
              const isSelected = id === selectedId;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(id)}
                  className={`px-4 py-2 rounded-full text-[13.5px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D633A8] ${
                    isSelected
                      ? 'bg-[#B4F6CE] text-[#0D0E12] font-semibold'
                      : 'text-[#4B505E] hover:text-[#0D0E12] font-medium'
                  }`}
                >
                  {id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Split: Featured Vertical Spotlight (Left 7 cols) + 4-Row Index List (Right 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Active Vertical Detailed Spotlight Card */}
          <div className="lg:col-span-7 bg-white rounded-[28px] border border-black/[0.06] p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-black/[0.06]">
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: activeVertical.accentBg, color: activeVertical.color }}
                  >
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-[26px] sm:text-[30px] tracking-[-0.03em] text-[#0D0E12] leading-tight">
                      {activeVertical.name}
                    </h3>
                    <p className="text-[14px] text-[#5B606E] mt-0.5">
                      {activeVertical.shortLabel} · Led by {activeVertical.leadName}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[13px] text-[#5B606E] hidden sm:inline whitespace-nowrap">
                  {activeVertical.cadence}
                </span>
              </div>

              <p className="text-[17px] sm:text-[18px] leading-[1.55] text-[#22252E] mt-6 max-w-[60ch]">
                {activeVertical.description}
              </p>

              <div className="mt-7">
                <p className="text-[13px] font-semibold text-[#5B606E] mb-3.5">
                  What you build here
                </p>
                <ul className="space-y-3">
                  {activeVertical.whatYoullDo.map((point, index) => (
                    <li
                      key={point}
                      className="flex items-start gap-3.5 text-[15px] leading-[1.5] text-[#2B2F3A]"
                    >
                      <span className="font-mono text-[12px] font-semibold text-[#0D0E12] bg-[#F4F5F7] rounded-md px-2 py-0.5 mt-0.5 shrink-0 tabular-nums">
                        0{index + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
              <p className="text-[13.5px] text-[#5B606E] sm:hidden">
                {activeVertical.cadence}
              </p>
              <p className="text-[13.5px] text-[#5B606E] hidden sm:block">
                Members can participate across multiple verticals every semester.
              </p>
              <button
                type="button"
                onClick={() => onSelectVerticalProjects(activeVertical.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[14px] bg-[#0D0E12] hover:bg-[#D633A8] text-white text-[14px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>See {activeVertical.name} projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Clean Clickable Editorial Directory of All 4 Verticals */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {VERTICAL_ORDER.map((id, idx) => {
              const v = VERTICALS[id];
              const isSelected = id === selectedId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedId(id)}
                  className={`w-full text-left rounded-[22px] p-5 sm:p-6 transition-all duration-150 border cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D633A8] ${
                    isSelected
                      ? 'bg-white border-[#0D0E12]/15 shadow-[0_12px_30px_-14px_rgba(13,14,18,0.12)]'
                      : 'bg-white/70 hover:bg-white border-black/[0.05]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[12px] text-[#6E7382] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span className="font-display font-bold text-[19px] tracking-[-0.02em] text-[#0D0E12]">
                          {v.name}
                        </span>
                        <span className="text-[13px] text-[#6E7382]">
                          · {v.shortLabel}
                        </span>
                      </div>
                      <p className="text-[14px] leading-[1.45] text-[#555A68] mt-1.5">
                        {v.tagline}
                      </p>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#B4F6CE] text-[#0D0E12]'
                          : 'bg-[#F4F5F7] text-[#6E7382]'
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

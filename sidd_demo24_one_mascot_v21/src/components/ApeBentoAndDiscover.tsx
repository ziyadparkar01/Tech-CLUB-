import { Rocket } from 'lucide-react';
import { PROJECTS, VERTICALS } from '../data/club';
import { ApeCloneLabel, ApeIridescentBorder } from './ApeIridescent';
import { SpecularButton } from './ui/SpecularButton';

interface ApeBentoAndDiscoverProps {
  onNavigate: (sectionId: string) => void;
}

const DISCOVER_ROW_1 = [
  { label: 'ALGORITHMS', color: '#8B5CF6', img: '/images/avatar-1.jpg', target: 'verticals' },
  { label: 'ROBOTICS & HARDWARE', color: '#12B96B', img: '/images/project-rover.jpg', target: 'verticals' },
  { label: 'OPEN SOURCE', color: '#2563EB', img: '/images/avatar-2.jpg', target: 'projects' },
];

const DISCOVER_ROW_2 = [
  { label: 'HACKATHONS', color: '#D633A8', img: '/images/project-hackathon.jpg', target: 'events' },
  { label: 'SYSTEMS & AI', color: '#0054FA', img: '/images/avatar-3.jpg', target: 'projects' },
];

export default function ApeBentoAndDiscover({ onNavigate }: ApeBentoAndDiscoverProps) {
  return (
    <div className="bg-[#EAEEF5] text-black select-none">
      {/* SECTION 3: ApeChain Bento Grid Carousel (SectionGridCarousel) */}
      <section aria-label="B/Stack Featured Ecosystem" className="py-16 sm:py-24 overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center">
                <Rocket className="w-4 h-4 text-[#89D0FF]" />
              </span>
              <h2 className="font-bstack-display font-black uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-black">
                B/Stack Builds
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-black/80 hover:text-[#0054FA] cursor-pointer"
            >
              <ApeCloneLabel text="SEE ALL PROJECTS" cloneClassName="text-[#0054FA]" />
              <span aria-hidden="true" className="text-[9px]">
                ▶
              </span>
            </button>
          </div>

          {/* Horizontal Scrollable Bento Pattern: 2x2 Small Cluster + 1 Large Featured Card */}
          <div className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar pb-4 snap-x">
            {/* Small 2x2 Cluster */}
            <div className="grid grid-cols-2 gap-4 shrink-0 w-[320px] sm:w-[440px] snap-start">
              {PROJECTS.slice(1, 5).map((proj) => (
                <button
                  key={`bento-sm-${proj.id}`}
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="group relative flex flex-col text-left cursor-pointer"
                >
                  <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#0B0C14] border border-black/10 shadow-md">
                    {proj.imageUrl ? (
                      <img
                        src={proj.imageUrl}
                        alt={proj.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className={`w-full h-full bg-gradient-to-br ${proj.previewGradient} flex items-center justify-center p-4`}
                      >
                        <span className="font-bstack-display font-black text-lg text-white text-center uppercase">
                          {proj.vertical}
                        </span>
                      </div>
                    )}
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 font-mono text-[10px] text-white">
                      {proj.vertical}
                    </span>
                    <ApeIridescentBorder
                      rx={12}
                      strokeWidth={2}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                  <div className="mt-2 font-bstack-display font-bold uppercase text-sm text-black truncate">
                    {proj.title}
                  </div>
                  <div className="text-xs text-black/60 truncate">{proj.badge}</div>
                </button>
              ))}
            </div>

            {/* Large Featured 2x2 Card */}
            {PROJECTS[0] && (
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group relative flex flex-col text-left shrink-0 w-[300px] sm:w-[430px] snap-start cursor-pointer"
              >
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#0B0C14] border border-black/10 shadow-lg">
                  <img
                    src={PROJECTS[0].imageUrl}
                    alt={PROJECTS[0].title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono text-[11px] text-white">
                    Featured · {PROJECTS[0].vertical}
                  </span>
                  <ApeIridescentBorder
                    rx={16}
                    strokeWidth={2}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
                <div className="mt-2.5 font-bstack-display font-black uppercase text-base sm:text-lg text-black">
                  {PROJECTS[0].title}
                </div>
                <div className="text-xs sm:text-sm text-black/65 line-clamp-1">
                  {PROJECTS[0].summary}
                </div>
              </button>
            )}

            {/* Vertical Tracks 2x2 Cluster */}
            <div className="grid grid-cols-2 gap-4 shrink-0 w-[320px] sm:w-[440px] snap-start">
              {Object.values(VERTICALS).map((v) => (
                <button
                  key={`bento-v-${v.id}`}
                  type="button"
                  onClick={() => onNavigate('verticals')}
                  className="group relative flex flex-col text-left cursor-pointer"
                >
                  <div
                    className="relative w-full aspect-square rounded-xl overflow-hidden border border-black/10 p-4 flex flex-col justify-between shadow-md"
                    style={{
                      background: `radial-gradient(circle at 25% 20%, ${v.color}55, #0B0C14 75%)`,
                    }}
                  >
                    <span className="self-start px-2.5 py-0.5 rounded-full bg-black/65 border border-white/15 font-mono text-[10px] text-white">
                      Track
                    </span>
                    <div className="font-bstack-display font-black text-2xl text-white tracking-tight">
                      {v.name}
                    </div>
                    <ApeIridescentBorder
                      rx={12}
                      strokeWidth={2}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                  <div className="mt-2 font-bstack-display font-bold uppercase text-sm text-black truncate">
                    {v.shortLabel}
                  </div>
                  <div className="text-xs text-black/60 truncate">Lead · {v.leadName}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Discover Categories Dual-Marquee (SectionDiscoverApps) */}
      <section aria-label="Discover Club Categories" className="py-16 sm:py-24 overflow-hidden">
        <div className="space-y-6">
          {/* Row 1 */}
          <div className="animate-ape-marquee-left">
            {[0, 1, 2].map((loop) => (
              <div key={`r1-${loop}`} aria-hidden={loop > 0} className="flex items-center gap-10 pr-10">
                {DISCOVER_ROW_1.map((item) => (
                  <button
                    key={`${loop}-${item.label}`}
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    className="group inline-flex items-center gap-5 cursor-pointer"
                  >
                    <span className="font-bstack-display font-black uppercase tracking-[-0.04em] text-4xl sm:text-6xl lg:text-7xl text-black">
                      <ApeCloneLabel text={item.label} cloneClassName="text-[#0054FA]" />
                    </span>
                    <span
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border border-black/10 shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
                      style={{ backgroundColor: item.color }}
                    >
                      <img src={item.img} alt="" className="w-full h-full object-cover" />
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="animate-ape-marquee-right">
            {[0, 1, 2].map((loop) => (
              <div key={`r2-${loop}`} aria-hidden={loop > 0} className="flex items-center gap-10 pr-10">
                {DISCOVER_ROW_2.map((item) => (
                  <button
                    key={`${loop}-${item.label}`}
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    className="group inline-flex items-center gap-5 cursor-pointer"
                  >
                    <span className="font-bstack-display font-black uppercase tracking-[-0.04em] text-4xl sm:text-6xl lg:text-7xl text-black">
                      <ApeCloneLabel text={item.label} cloneClassName="text-[#0054FA]" />
                    </span>
                    <span
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border border-black/10 shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                      style={{ backgroundColor: item.color }}
                    >
                      <img src={item.img} alt="" className="w-full h-full object-cover" />
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Centered Ape Blue Secondary Pill CTA */}
        <div className="mt-14 flex justify-center px-4">
          <div className="relative inline-flex rounded-full">
            <ApeIridescentBorder rx={999} strokeWidth={2} />
            <SpecularButton
              size="lg"
              radius={999}
              tint="#0054FA"
              tintOpacity={1}
              textColor="#ffffff"
              lineColor="#89D0FF"
              baseColor="#A281FF"
              onClick={() => onNavigate('projects')}
              className="font-mono text-xs font-bold uppercase tracking-[0.16em] shadow-[0_14px_40px_rgba(0,84,250,0.4)]"
            >
              <span>Browse All Projects</span>
            </SpecularButton>
          </div>
        </div>
      </section>
    </div>
  );
}

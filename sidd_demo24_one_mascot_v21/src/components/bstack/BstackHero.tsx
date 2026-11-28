import { MotionConfig, motion } from 'motion/react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { CLUB_META } from '../../data/club';
import { HoverBorderGradient } from '../ui/hover-border-gradient';

interface BstackHeroProps {
  ready?: boolean;
  onNavigate?: (sectionId: string) => void;
}

const MARQUEE_ITEMS = [
  'B/ALGO',
  'B/UILD',
  'B/HACK',
  'B/DEV',
  'ROBOTICS & PCBS',
  '36H HACKATHONS',
  'OPEN SOURCE',
  'SYSTEMS & AI',
  'COMPETITIVE PROGRAMMING',
];

const HERO_SPRING = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 26,
  mass: 0.85,
};

export default function BstackHero({ ready = true, onNavigate }: BstackHeroProps) {
  const navigateTo = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        aria-label="B/Stack — Bosscoder School of Technology Tech Club"
        className="bstack-landing relative z-20 w-full min-h-[100svh] bg-transparent text-white flex flex-col justify-between overflow-x-clip"
      >
        {/* Soft Ambient Glows (BackgroundLines renders behind via FixedBackground) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full bg-[#0055FF]/14 blur-[140px]"
        />

        {/* Top Clearance for Dynamic Island Navbar */}
        <div className="h-[58px] sm:h-[68px] shrink-0" aria-hidden="true" />

        {/* Centered Front Cover Content */}
        <div className="relative z-10 w-full flex-1 flex items-center justify-center py-10 sm:py-14">
          <div className="max-w-4xl w-full mx-auto px-5 sm:px-8">
            <motion.div
              initial={false}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={HERO_SPRING}
              className="flex flex-col items-center text-center"
            >
              {/* Live Campus Collective Badge */}
              <HoverBorderGradient
                as="div"
                accentColor="#19DC84"
                duration={1.3}
                containerClassName="rounded-full"
                innerBgClassName="bg-[#06070A]"
                className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#19DC84] shadow-[0_0_8px_#19DC84] animate-pulse" />
                <span className="font-bstack-display text-xs font-semibold tracking-wide text-white/90">
                  B/Stack · {CLUB_META.institution}
                </span>
                <span className="hidden sm:inline text-xs text-[#9CA3AF]">
                  · {CLUB_META.established}
                </span>
              </HoverBorderGradient>

              {/* Bold Tech Club Display Headline */}
              <h1 className="mt-7 font-bstack-display font-extrabold uppercase tracking-[-0.045em] leading-[0.94] text-[clamp(2.75rem,6.8vw,5.75rem)] text-white">
                Where campus
                <span className="block mt-1">
                  builders{' '}
                  <span className="bg-gradient-to-r from-[#67E8F9] via-[#19DC84] to-[#B4F6CE] bg-clip-text text-transparent">
                    ship real tech.
                  </span>
                </span>
              </h1>

              {/* Clean Editorial Club Copy */}
              <p className="mt-6 max-w-[54ch] text-[15.5px] sm:text-[18px] leading-[1.6] text-[#A1A6B3]">
                The student-run engineering collective at Bosscoder School of Technology.
                From algorithms and custom robotics to 36-hour hackathons and open-source
                platforms—we learn by shipping together.
              </p>

              {/* Primary Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <HoverBorderGradient
                  as="button"
                  type="button"
                  onClick={() => navigateTo('projects')}
                  accentColor="#67E8F9"
                  duration={1}
                  containerClassName="rounded-full shadow-[0_8px_28px_rgba(57,132,255,0.2)]"
                  innerBgClassName="bg-white"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 text-black font-semibold text-sm tracking-[-0.01em] cursor-pointer"
                >
                  <span>Explore Student Builds</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </HoverBorderGradient>

                <HoverBorderGradient
                  as="button"
                  type="button"
                  onClick={() => navigateTo('events')}
                  accentColor="#3984FF"
                  duration={1.15}
                  clockwise={false}
                  containerClassName="rounded-full"
                  innerBgClassName="bg-[#07090F]"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-white font-medium text-sm tracking-[-0.01em] cursor-pointer"
                >
                  <Layers className="w-4 h-4 text-[#67E8F9]" />
                  <span>Upcoming Hackathons</span>
                </HoverBorderGradient>
              </div>

              {/* Club Metrics */}
              <div className="mt-11 pt-6 border-t border-white/[0.1] w-full max-w-[640px] grid grid-cols-2 sm:grid-cols-4 gap-6">
                {CLUB_META.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-bstack-display font-bold text-xl sm:text-2xl text-white tabular-nums tracking-tight">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs text-[#9CA3AF]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Club Marquee Strip */}
        <div
          className={`relative z-10 w-full bg-[#07080B]/80 backdrop-blur-sm border-y border-white/[0.08] overflow-hidden transition-opacity duration-700 ${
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

          <div className="animate-bstack-marquee py-3.5 text-xs tracking-[0.1em] text-[#9CA3AF]">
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
                    <span className="font-bstack-display font-semibold text-white/85">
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
      </section>
    </MotionConfig>
  );
}

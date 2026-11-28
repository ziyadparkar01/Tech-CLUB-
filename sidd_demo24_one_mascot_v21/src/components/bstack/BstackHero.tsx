interface BstackHeroProps {
  ready?: boolean;
}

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

export default function BstackHero({ ready = true }: BstackHeroProps) {
  return (
    <section
      id="home"
      aria-label="Bosscoder School of Technology Tech Club Hero"
      className="bstack-landing relative z-20 w-full min-h-[100svh] bg-[#000000] text-white flex flex-col justify-between overflow-x-clip"
    >
      {/* Top clearance for the hanging Dynamic Island navbar */}
      <div className="h-[56px] sm:h-[60px] shrink-0" aria-hidden="true" />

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
                <p className="font-medium text-[18px] sm:text-[20px] leading-[1.35] tracking-[-0.02em] text-white">
                  Bosscoder School of Technology&apos;s student tech club.
                </p>
                <p className="font-normal text-[14.5px] sm:text-[15.5px] leading-[1.55] tracking-[-0.005em] text-[#9CA3AF] mt-2">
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

import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CLUB_META } from '../data/club';
import { ApeIridescentBorder } from './ApeIridescent';
import { SpecularButton } from './ui/SpecularButton';
import { scrollToElement } from '../utils/scroll';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  const [counts, setCounts] = useState({
    members: '12',
    projects: '08',
    events: '05',
    verticals: '2',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    let frames = 0;
    let lastStep = performance.now();
    const maxFrames = 20;
    const stepMs = 65;

    const tick = (now: number) => {
      if (now - lastStep >= stepMs) {
        lastStep = now;
        frames++;
        if (frames < maxFrames) {
          setCounts({
            members: `${Math.floor(Math.random() * 80 + 30)}+`,
            projects: `${Math.floor(Math.random() * 30 + 10)}+`,
            events: `${Math.floor(Math.random() * 20 + 5)}+`,
            verticals: `${Math.floor(Math.random() * 6 + 1)}`,
          });
        } else {
          setCounts({
            members: '140+',
            projects: '42+',
            events: '28+',
            verticals: '4',
          });
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) scrollToElement(el);
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="B/Stack Spotlight"
      className="relative w-full py-24 sm:py-32 bg-[#EAEEF5] text-black overflow-hidden select-none"
    >
      {/* ApeChain Tilted 3D Perspective Floating Background Cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ perspective: '1000px' }}
      >
        <div
          className="hidden lg:block absolute -left-16 top-16 w-[300px] h-[360px] rounded-2xl border border-black/10 bg-white/70 p-4 opacity-25 shadow-2xl"
          style={{
            transform:
              'translate3d(0, 0, -400px) rotateX(7.5deg) rotateY(-15deg) rotateZ(2.5deg)',
          }}
        >
          <div className="w-full h-full rounded-xl bg-gradient-to-br from-[#0054FA]/20 to-[#8B5CF6]/20" />
        </div>
        <div
          className="hidden lg:block absolute right-1/3 -bottom-16 w-[280px] h-[320px] rounded-2xl border border-black/10 bg-white/80 p-4 opacity-40 shadow-2xl"
          style={{
            transform:
              'translate3d(0, 0, -320px) rotateX(7.5deg) rotateY(-15deg) rotateZ(2.5deg)',
          }}
        >
          <div className="w-full h-full rounded-xl bg-gradient-to-br from-[#12B96B]/20 to-[#67E8F9]/20" />
        </div>
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column (ApeChain SectionSpotlight layout) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* [B/STACK][SPOTLIGHT] Badge */}
            <div className="inline-flex items-center border border-black/20 rounded-md overflow-hidden font-mono text-[11px] font-bold uppercase tracking-[0.15em]">
              <span className="px-2.5 py-1 bg-black text-white">B/STACK</span>
              <span className="px-2.5 py-1 bg-[#0054FA] text-white">SPOTLIGHT</span>
            </div>

            {/* Giant Condensed Heading */}
            <h2 className="mt-5 font-bstack-display font-black uppercase tracking-[-0.04em] leading-[0.94] text-[clamp(2.8rem,6.5vw,5.5rem)] text-black">
              Where builders
              <span className="block">
                shine &amp; <span className="text-[#0054FA]">you ship</span>
              </span>
            </h2>

            {/* 3-Paragraph Club Story */}
            <div className="mt-6 space-y-3.5 max-w-[56ch] text-[15px] sm:text-base leading-relaxed text-black/75">
              <p>
                {CLUB_META.institution}&apos;s student-led engineering collective where coders,
                hardware tinkerers, and weekend hackers build real software &amp; robotics together.
              </p>
              <p>
                Every semester brings <strong className="text-black font-semibold">4 tech verticals</strong>,
                weekly coding duels, PCB &amp; rover jams, and 36-hour campus hackathons{' '}
                <span aria-hidden="true">🚀✨</span>
              </p>
            </div>

            {/* Live Counters Strip */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
              {[
                { val: counts.members, label: 'Builders' },
                { val: counts.projects, label: 'Shipped' },
                { val: counts.events, label: 'Events' },
                { val: counts.verticals, label: 'Tracks' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-black/10 bg-white/75 px-3.5 py-3 shadow-sm"
                >
                  <div className="font-bstack-display font-black text-2xl text-black tabular-nums">
                    {s.val}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-black/60">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Gradient-Bordered White Pill CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="relative inline-flex rounded-full">
                <ApeIridescentBorder rx={999} strokeWidth={2} />
                <SpecularButton
                  size="md"
                  radius={999}
                  tint="#ffffff"
                  tintOpacity={1}
                  textColor="#0B0C10"
                  lineColor="#0054FA"
                  baseColor="#A281FF"
                  onClick={() => jumpTo('verticals')}
                  className="font-mono text-xs font-bold uppercase tracking-[0.14em] shadow-md"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="w-4 h-4" />
                </SpecularButton>
              </div>

              <div className="relative inline-flex rounded-full">
                <ApeIridescentBorder rx={999} strokeWidth={1.5} />
                <SpecularButton
                  size="md"
                  radius={999}
                  tint="#0054FA"
                  tintOpacity={0.95}
                  textColor="#ffffff"
                  lineColor="#89D0FF"
                  onClick={() => jumpTo('events')}
                  className="font-mono text-xs font-bold uppercase tracking-[0.14em]"
                >
                  <span>Go Events</span>
                </SpecularButton>
              </div>
            </div>
          </motion.div>

          {/* Right Foreground Tilted Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
            style={{ perspective: '900px' }}
          >
            <div
              className="group relative w-full max-w-[380px] rounded-3xl bg-[#0B0C14] text-white p-5 shadow-[0_32px_70px_rgba(0,0,0,0.28)] transition-transform duration-500 hover:rotate-0"
              style={{
                transform: 'rotateX(6deg) rotateY(-10deg) rotateZ(2deg)',
              }}
            >
              <ApeIridescentBorder rx={24} strokeWidth={2} />

              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-black mb-4 border border-white/10">
                <img
                  src="/images/project-hackathon.jpg"
                  alt="B/Hack Winter Sprint"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white">
                  36H Sprint
                </span>
              </div>

              <div className="font-bstack-display font-black uppercase text-2xl tracking-tight text-white">
                B/Hack Winter Sprint
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                120+ campus builders teaming up to prototype, solder, and pitch working products in 36 hours.
              </p>

              <div className="mt-5">
                <SpecularButton
                  size="sm"
                  radius={999}
                  tint="#ffffff"
                  tintOpacity={1}
                  textColor="#0B0C10"
                  lineColor="#A281FF"
                  onClick={() => jumpTo('events')}
                  className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
                >
                  <span>What&apos;s This</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </SpecularButton>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

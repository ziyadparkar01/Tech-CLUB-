import { useState } from 'react';
import { CLUB_META } from '../data/club';
import { Github, Instagram, Linkedin, Mail, ArrowUp, Rocket } from 'lucide-react';
import { scrollToY } from '../utils/scroll';
import { SpecularButton } from './ui/SpecularButton';
import { ApeCloneLabel } from './ApeIridescent';

export default function FooterSection() {
  const [rocketAscending, setRocketAscending] = useState(false);

  const handleBackToTop = () => {
    setRocketAscending(true);
    scrollToY(0);
    setTimeout(() => {
      setRocketAscending(false);
    }, 1400);
  };

  return (
    <footer
      id="contact"
      className="relative w-full pt-20 pb-12 overflow-hidden bg-[#0054FA] text-white select-none"
      aria-label="Site Footer"
    >
      {/* ApeChain Deep Ape Blue Radial Shader Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 25% 15%, rgba(137, 208, 255, 0.35) 0%, rgba(0, 84, 250, 0.92) 45%, #002375 100%)',
        }}
      />

      {/* Dark 3D Angled Architectural Slabs rising from bottom (ApeChain Footer motif) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-56 overflow-hidden opacity-35">
        <div
          className="absolute -bottom-16 left-[4%] w-64 h-64 rounded-2xl bg-[#04091A] border border-white/10"
          style={{ transform: 'perspective(800px) rotateX(24deg) rotateZ(-14deg)' }}
        />
        <div
          className="absolute -bottom-24 left-[36%] w-72 h-72 rounded-2xl bg-[#04091A] border border-white/10"
          style={{ transform: 'perspective(800px) rotateX(28deg) rotateZ(12deg)' }}
        />
        <div
          className="absolute -bottom-16 right-[6%] w-64 h-64 rounded-2xl bg-[#04091A] border border-white/10"
          style={{ transform: 'perspective(800px) rotateX(22deg) rotateZ(-18deg)' }}
        />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Back to top rocket launcher button */}
        <div className="flex justify-center -mt-10 mb-14">
          <SpecularButton
            size="md"
            radius={999}
            tint="#000000"
            tintOpacity={0.65}
            blur={12}
            lineColor="#89D0FF"
            onClick={handleBackToTop}
            data-magnetic="true"
            className="group font-mono text-xs font-bold uppercase tracking-wider"
          >
            <Rocket
              className={`w-4 h-4 text-[#89D0FF] transform transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                rocketAscending ? '-translate-y-8 opacity-0' : 'group-hover:-translate-y-1'
              }`}
            />
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-white/75" />
          </SpecularButton>
        </div>

        {/* Top Row: Tagline + 3 Right-Aligned Columns (ApeChain MainFooter layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/20">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="font-bstack-display font-bold text-2xl sm:text-3xl tracking-tight text-white leading-tight max-w-sm">
                Made on campus by students who love to build.
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/75 mt-3">
                B/Algo · B/Uild · B/Hack · B/Dev · {CLUB_META.established}
              </p>
            </div>

            {/* Social icons */}
            <div className="flex items-center space-x-3">
              <SpecularButton
                as="a"
                href={CLUB_META.socials.github}
                target="_blank"
                rel="noreferrer"
                size="sm"
                radius={999}
                tint="#000000"
                tintOpacity={0.35}
                lineColor="#ffffff"
                className="!p-3"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </SpecularButton>
              <SpecularButton
                as="a"
                href={CLUB_META.socials.instagram}
                target="_blank"
                rel="noreferrer"
                size="sm"
                radius={999}
                tint="#000000"
                tintOpacity={0.35}
                lineColor="#EB8280"
                className="!p-3"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </SpecularButton>
              <SpecularButton
                as="a"
                href={CLUB_META.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                size="sm"
                radius={999}
                tint="#000000"
                tintOpacity={0.35}
                lineColor="#89D0FF"
                className="!p-3"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </SpecularButton>
              <SpecularButton
                as="a"
                href={`mailto:${CLUB_META.socials.email}`}
                size="sm"
                radius={999}
                tint="#000000"
                tintOpacity={0.35}
                lineColor="#EBBF9A"
                className="!p-3"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </SpecularButton>
            </div>
          </div>

          {/* 3 Right-Aligned Navigation Columns with Clone-Hover Effect */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:text-right">
            <div>
              <h3 className="font-bstack-display font-bold text-xl uppercase tracking-tight text-white mb-4">
                Build on B/Stack
              </h3>
              <ul className="space-y-2.5 font-mono text-xs uppercase tracking-widest">
                {['Algorithms', 'Robotics Lab', 'Hackathons', 'Open Source'].map((label) => (
                  <li key={label}>
                    <a href="#verticals" className="text-white/85 hover:text-white inline-block">
                      <ApeCloneLabel text={label} cloneClassName="text-[#89D0FF]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bstack-display font-bold text-xl uppercase tracking-tight text-white mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 font-mono text-xs uppercase tracking-widest">
                {[
                  { label: 'Spotlight', href: '#about' },
                  { label: 'Projects', href: '/projects' },
                  { label: 'CRT Events', href: '#events' },
                  { label: 'Core Crew', href: '/team' },
                ].map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="text-white/85 hover:text-white inline-block">
                      <ApeCloneLabel text={item.label} cloneClassName="text-[#89D0FF]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bstack-display font-bold text-xl uppercase tracking-tight text-white mb-4">
                Community
              </h3>
              <ul className="space-y-2.5 font-mono text-xs uppercase tracking-widest">
                {[
                  { label: 'GitHub', href: CLUB_META.socials.github },
                  { label: 'Instagram', href: CLUB_META.socials.instagram },
                  { label: 'LinkedIn', href: CLUB_META.socials.linkedin },
                  { label: 'Email Crew', href: `mailto:${CLUB_META.socials.email}` },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="text-white/85 hover:text-white inline-block"
                    >
                      <ApeCloneLabel text={item.label} cloneClassName="text-[#89D0FF]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Overlapping White Wordmark (ApeChain Canvas 4 motif) */}
        <div className="w-full flex items-center justify-center my-8 overflow-hidden">
          <span className="font-bstack-display font-black uppercase text-6xl min-[400px]:text-7xl sm:text-9xl lg:text-[11.5rem] tracking-[-0.05em] leading-none text-white/95 select-none">
            B/STACK
          </span>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-white/75 gap-4">
          <div>© 2026 B/STACK · {CLUB_META.institution}</div>
          <div>Built for campus builders</div>
        </div>
      </div>
    </footer>
  );
}

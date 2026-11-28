import { useState } from 'react';
import { CLUB_META } from '../data/club';
import { Github, Instagram, Linkedin, Mail, ArrowUp, Rocket } from 'lucide-react';
import { scrollToY } from '../utils/scroll';
import { SpecularButton } from './ui/SpecularButton';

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
      className="relative w-full pt-20 pb-12 border-t border-white/10 bg-[#000000] select-none"
      aria-label="Site Footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to top rocket launcher button */}
        <div className="flex justify-center -mt-28 mb-12">
          <SpecularButton
            size="md"
            radius={999}
            tint="#67E8F9"
            tintOpacity={0.05}
            blur={10}
            lineColor="#67E8F9"
            onClick={handleBackToTop}
            data-magnetic="true"
            className="group font-mono text-xs font-bold uppercase tracking-wider"
          >
            <Rocket
              className={`w-4 h-4 text-[#67E8F9] transform transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                rocketAscending ? '-translate-y-8 opacity-0' : 'group-hover:-translate-y-1'
              }`}
            />
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#A7A3C7]" />
          </SpecularButton>
        </div>

        {/* GIANT EXTRUDED WORDMARK */}
        <div className="w-full flex items-center justify-center my-8 overflow-hidden">
          <span className="font-display font-black text-5xl min-[400px]:text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] tracking-tight leading-none wordmark-extrusion opacity-90 select-none">
            B<span className="text-[#67E8F9]">/</span>Stack
          </span>
        </div>

        {/* Navigation & Social Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 border-y border-white/10">
          <div className="text-center md:text-left">
            <p className="font-body font-medium text-base sm:text-lg tracking-[-0.015em] text-white leading-snug">
              Made on campus by students who love to build.
            </p>
            <p className="font-mono text-xs text-[#9CA3AF] mt-1">
              B/Algo · B/Uild · B/Hack · B/Dev · {CLUB_META.established}
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center space-x-4">
            <SpecularButton
              as="a"
              href={CLUB_META.socials.github}
              target="_blank"
              rel="noreferrer"
              size="sm"
              radius={999}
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
              lineColor="#D633A8"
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
              lineColor="#3984FF"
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
              lineColor="#19DC84"
              className="!p-3"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </SpecularButton>
          </div>
        </div>

        {/* Copyright & Disclaimer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#9CA3AF]/75 gap-4">
          <div>
            © 2026 B/Stack · Bosscoder School of Technology
          </div>
          <div className="font-mono text-xs text-[#9CA3AF]">
            come say hi at the next jam
          </div>
        </div>
      </div>
    </footer>
  );
}

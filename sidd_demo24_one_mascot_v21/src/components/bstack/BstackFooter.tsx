import { ArrowUp } from 'lucide-react';
import { CLUB_META } from '../../data/club';
import { BstackMark } from './BstackNavbar';

interface BstackFooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function BstackFooter({ onNavigate }: BstackFooterProps) {
  return (
    <footer
      aria-label="Site Footer"
      className="w-full bg-white border-t border-black/[0.06] py-12"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-black/[0.06]">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2.5 text-[#0D0E12] cursor-pointer"
            >
              <BstackMark className="w-7 h-7" />
              <span className="font-display font-extrabold text-[21px] tracking-[-0.03em]">
                Bstack
              </span>
            </button>
            <p className="text-[14px] text-[#5B606E] mt-2">
              {CLUB_META.institution} · Student Engineering Collective
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[14px] font-medium text-[#4B505E]">
            <button type="button" onClick={() => onNavigate('verticals')} className="hover:text-[#0D0E12] transition-colors cursor-pointer">
              Verticals
            </button>
            <button type="button" onClick={() => onNavigate('projects')} className="hover:text-[#0D0E12] transition-colors cursor-pointer">
              Projects
            </button>
            <button type="button" onClick={() => onNavigate('events')} className="hover:text-[#0D0E12] transition-colors cursor-pointer">
              Events
            </button>
            <button type="button" onClick={() => onNavigate('crew')} className="hover:text-[#0D0E12] transition-colors cursor-pointer">
              Crew
            </button>
            <button type="button" onClick={() => onNavigate('join')} className="hover:text-[#D633A8] transition-colors cursor-pointer">
              Join Club
            </button>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#F4F5F7] hover:bg-[#B4F6CE] text-[#0D0E12] flex items-center justify-center transition-colors self-start md:self-auto shrink-0 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[#6E7382]">
          <p>© {new Date().getFullYear()} Bstack · {CLUB_META.institution}</p>
          <div className="flex items-center gap-6">
            <a href={CLUB_META.socials.github} target="_blank" rel="noreferrer" className="hover:text-[#0D0E12] transition-colors">
              GitHub
            </a>
            <a href={CLUB_META.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-[#0D0E12] transition-colors">
              Instagram
            </a>
            <a href={CLUB_META.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#0D0E12] transition-colors">
              LinkedIn
            </a>
            <a href={`mailto:${CLUB_META.socials.email}`} className="hover:text-[#0D0E12] transition-colors">
              {CLUB_META.socials.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

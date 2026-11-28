import { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PROJECTS, Project } from '../data/club';
import { glowStyle, hexToRgb } from '../utils/glow';
import { setMascot } from '../utils/mascotStore';
import { ArrowUpRight, Github, Sparkles, X } from 'lucide-react';
import { HoverBorderGradient } from './ui/hover-border-gradient';
import CircularCarousel, { CircularCarouselItem } from './CircularCarousel';

interface ProjectsSectionProps {
  scrollProgress: number;
}

const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' } as const;
const BODY_SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', -apple-system, sans-serif" } as const;
const LABEL_SANS = { fontFamily: "'Plus Jakarta Sans', 'Outfit', -apple-system, sans-serif" } as const;

const LIST_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 28,
  mass: 0.82,
};

/** "RoboStack Rover X6" -> { first: "RoboStack", rest: "Rover X6" } */
function splitTitle(title: string) {
  const name = title.includes(':') ? title.split(':').slice(1).join(':').trim() : title;
  const [first, ...rest] = name.split(' ');
  return { first, rest: rest.join(' ') };
}

function renderIllustration(type: Project['illustrationSvg']) {
  switch (type) {
    case 'rover':
      return (
        <svg className="w-full h-full text-[#E6EDF7]" viewBox="0 0 160 120" fill="none">
          <rect x="35" y="45" width="90" height="35" rx="6" fill="#0B0A16" />
          <rect x="45" y="32" width="40" height="15" rx="3" fill="#67E8F9" />
          <circle cx="45" cy="85" r="14" fill="#0B1226" stroke="#E6EDF7" strokeWidth="3" />
          <circle cx="80" cy="85" r="14" fill="#0B1226" stroke="#E6EDF7" strokeWidth="3" />
          <circle cx="115" cy="85" r="14" fill="#0B1226" stroke="#E6EDF7" strokeWidth="3" />
          <line x1="100" y1="45" x2="115" y2="20" stroke="#1D9E75" strokeWidth="3" strokeLinecap="round" />
          <circle cx="115" cy="20" r="4" fill="#67E8F9" />
          <path d="M 120 12 A 12 12 0 0 1 126 24" stroke="#67E8F9" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'code':
      return (
        <svg className="w-full h-full text-[#E6EDF7]" viewBox="0 0 160 120" fill="none">
          <rect x="25" y="20" width="110" height="75" rx="8" fill="#0B0A16" />
          <circle cx="40" cy="32" r="3.5" fill="#F0997B" />
          <circle cx="50" cy="32" r="3.5" fill="#67E8F9" />
          <circle cx="60" cy="32" r="3.5" fill="#5DCAA5" />
          <line x1="38" y1="50" x2="75" y2="50" stroke="#8B5CF6" strokeWidth="4" strokeLinecap="round" />
          <line x1="82" y1="50" x2="110" y2="50" stroke="#E6EDF7" strokeWidth="4" strokeLinecap="round" />
          <line x1="48" y1="64" x2="95" y2="64" stroke="#67E8F9" strokeWidth="4" strokeLinecap="round" />
          <line x1="48" y1="78" x2="80" y2="78" stroke="#8B5CF6" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg className="w-full h-full text-[#E6EDF7]" viewBox="0 0 160 120" fill="none">
          <path d="M 50 70 A 20 20 0 0 1 70 45 A 25 25 0 0 1 115 50 A 18 18 0 0 1 120 70 Z" fill="#378ADD" />
          <circle cx="45" cy="80" r="7" fill="#0B0A16" stroke="#67E8F9" strokeWidth="2" />
          <circle cx="80" cy="88" r="7" fill="#0B0A16" stroke="#67E8F9" strokeWidth="2" />
          <circle cx="115" cy="80" r="7" fill="#0B0A16" stroke="#67E8F9" strokeWidth="2" />
          <line x1="45" y1="80" x2="80" y2="88" stroke="#0B0A16" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="80" y1="88" x2="115" y2="80" stroke="#0B0A16" strokeWidth="2" strokeDasharray="3 3" />
        </svg>
      );
    case 'trophy':
      return (
        <svg className="w-full h-full text-[#E6EDF7]" viewBox="0 0 160 120" fill="none">
          <path d="M 55 30 L 105 30 L 95 65 A 15 15 0 0 1 65 65 Z" fill="#D85A30" />
          <path d="M 55 35 C 40 35 40 55 58 55" stroke="#0B0A16" strokeWidth="3" fill="none" />
          <path d="M 105 35 C 120 35 120 55 102 55" stroke="#0B0A16" strokeWidth="3" fill="none" />
          <rect x="75" y="65" width="10" height="20" fill="#0B0A16" />
          <rect x="60" y="85" width="40" height="12" rx="3" fill="#0B0A16" />
          <circle cx="80" cy="46" r="6" fill="#67E8F9" />
        </svg>
      );
    case 'iot':
      return (
        <svg className="w-full h-full text-[#E6EDF7]" viewBox="0 0 160 120" fill="none">
          <rect x="60" y="45" width="40" height="45" rx="6" fill="#1D9E75" />
          <polygon points="50,45 80,25 110,45" fill="#67E8F9" />
          <circle cx="80" cy="65" r="8" fill="#0B0A16" />
          <path d="M 95 55 A 16 16 0 0 1 105 75" stroke="#1D9E75" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 102 48 A 24 24 0 0 1 114 82" stroke="#1D9E75" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export default function ProjectsSection(_props: ProjectsSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects = PROJECTS;
  const activeIdx = Math.max(
    0,
    hoveredId ? projects.findIndex((p) => p.id === hoveredId) : 0
  );
  const featuredProject = projects[activeIdx] ?? projects[0];
  const featuredRgb = hexToRgb(featuredProject?.verticalColor ?? '#7F77DD');

  // 10 cards (2x loop of the 5 projects) so the 3D cylinder forms a full, continuous ring
  const carouselItems: CircularCarouselItem[] = [...projects, ...projects].map((proj, idx) => ({
    id: `${proj.id}-${idx}`,
    src: proj.imageUrl,
    alt: proj.title,
    title: proj.title,
    subtitle: proj.vertical,
    customContent: proj.imageUrl ? undefined : (
      <div
        className={`w-full h-full bg-gradient-to-br ${proj.previewGradient} flex flex-col items-center justify-center p-6`}
      >
        <div className="w-full h-full max-w-[140px]">
          {renderIllustration(proj.illustrationSvg)}
        </div>
      </div>
    ),
  }));

  // Keep page mascot synced with currently highlighted project
  useEffect(() => {
    setMascot({
      color: featuredProject?.verticalColor ?? '#7F77DD',
      kick: activeIdx,
      reel: false,
    });
  }, [featuredProject?.verticalColor, activeIdx]);

  // Close modal on Escape
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        aria-label="Projects Section"
        style={BODY_SANS}
        className="relative w-full min-h-[calc(100svh-80px)] pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden"
      >
        {/* Reactive Ambient Backdrop */}
        <AnimatePresence mode="wait">
          {featuredProject && (
            <motion.div
              key={featuredProject.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-0"
            >
              <div
                className="absolute inset-0 transition-all duration-700"
                style={{
                  background: `radial-gradient(ellipse 65% 55% at 72% 40%, rgb(${featuredRgb} / 0.18) 0%, rgb(${featuredRgb} / 0.04) 52%, transparent 78%)`,
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={LIST_SPRING}
            className="pb-7 border-b border-white/[0.1]"
          >
            <span
              style={LABEL_SANS}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A9CA6]"
            >
              Student Builds · {String(projects.length).padStart(2, '0')} Shipped
            </span>
            <h2 className="mt-2 font-display font-black text-3xl sm:text-5xl text-[#F4EEFF] tracking-tight leading-none">
              Things we <span className="italic font-normal" style={SERIF}>built</span>.
            </h2>
          </motion.div>

          {/* 3D Cylinder Project Carousel */}
          <div className="relative w-full h-[360px] sm:h-[460px] lg:h-[560px] mt-2">
            <CircularCarousel
              items={carouselItems}
              preset="cylinder"
              intro="rise"
              cardWidth={216}
              aspectRatio={1}
              speed={14}
              captions={false}
              gap={78}
              tilt={-5}
              curve={1}
              perspective={1280}
              autoplay="drift"
              interval={3}
              direction="left"
              momentum={0.6}
              snap
              pauseOnHover
              focusOnClick
              draggable
              parallax={0.3}
              stretch={0.5}
              fadeColor="#000000"
              depthFade={0.55}
              innerShade={0.6}
              cornerRadius={12}
              onItemClick={(_item, idx) => {
                const proj = projects[idx % projects.length];
                if (proj) setSelectedProject(proj);
              }}
            />
          </div>

          {/* List + Live Preview Split */}
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Project List */}
            <div
              className="lg:col-span-7 divide-y divide-white/[0.08]"
              onMouseLeave={() => setHoveredId(null)}
            >
              {projects.map((proj, i) => {
                const { first, rest } = splitTitle(proj.title);
                const isFocused = featuredProject?.id === proj.id;
                const anyHovered = hoveredId !== null;
                const dimmed = anyHovered && !isFocused;

                return (
                  <motion.button
                    key={proj.id}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: dimmed ? 0.52 : 1, y: 0 }}
                    transition={{
                      opacity: { duration: 0.2 },
                      y: { delay: i * 0.045, ...LIST_SPRING },
                    }}
                    whileTap={{ scale: 0.99 }}
                    onMouseEnter={() => setHoveredId(proj.id)}
                    onFocus={() => setHoveredId(proj.id)}
                    onClick={() => setSelectedProject(proj)}
                    aria-label={`Open ${proj.title}`}
                    className="group relative w-full text-left py-4 sm:py-5 px-3 sm:px-4 rounded-2xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67E8F9]"
                  >
                    {/* Gliding Row Highlight */}
                    {isFocused && (
                      <motion.span
                        layoutId="projects-list-highlight"
                        transition={LIST_SPRING}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl border border-white/[0.12] bg-white/[0.045]"
                        style={{
                          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08), 0 12px 32px -12px rgb(${hexToRgb(proj.verticalColor)} / 0.28)`,
                        }}
                      />
                    )}

                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5 mb-1.5" style={LABEL_SANS}>
                          <span className="text-[11.5px] font-semibold tabular-nums text-[#9A9CA6]">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold tracking-wide"
                            style={{
                              color: proj.verticalColor,
                              backgroundColor: `rgb(${hexToRgb(proj.verticalColor)} / 0.14)`,
                            }}
                          >
                            {proj.vertical}
                          </span>
                          <span className="text-[11.5px] font-medium text-[#A7A3C7]/85">
                            {proj.badge}
                          </span>
                        </div>

                        <motion.div
                          animate={{ x: isFocused ? 6 : 0 }}
                          transition={LIST_SPRING}
                          className="text-[#F4EEFF] text-2xl sm:text-3xl lg:text-[34px] leading-[1.08] tracking-tight"
                        >
                          <span className="italic" style={SERIF}>
                            {first}
                          </span>{' '}
                          <span className="font-display font-semibold uppercase">{rest}</span>
                        </motion.div>

                        <p className="mt-1.5 text-xs sm:text-sm text-[#A7A3C7] line-clamp-1 max-w-xl font-normal">
                          {proj.summary}
                        </p>
                      </div>

                      <motion.span
                        animate={{
                          x: isFocused ? 2 : 0,
                          y: isFocused ? -2 : 0,
                          scale: isFocused ? 1.08 : 1,
                        }}
                        transition={LIST_SPRING}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                          isFocused
                            ? 'border-white/30 bg-white text-[#0B0A16]'
                            : 'border-white/10 bg-white/[0.03] text-[#A7A3C7]'
                        }`}
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Desktop Live Preview Card (follows hovered/focused list row) */}
            {featuredProject && (
              <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={featuredProject.id}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.97 }}
                    transition={LIST_SPRING}
                    onClick={() => setSelectedProject(featuredProject)}
                    className="glass rounded-3xl p-5 cursor-pointer group border border-white/[0.1]"
                    style={glowStyle(featuredProject.verticalColor)}
                  >
                    <div
                      className={`relative w-full aspect-[16/10] rounded-2xl bg-gradient-to-br ${featuredProject.previewGradient} flex items-center justify-center p-6 overflow-hidden border border-white/10`}
                    >
                      <motion.div
                        initial={{ scale: 0.9, rotate: -2 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={LIST_SPRING}
                        className="w-full h-full max-w-[280px] group-hover:scale-105 transition-transform duration-300"
                      >
                        {renderIllustration(featuredProject.illustrationSvg)}
                      </motion.div>
                      <span
                        style={LABEL_SANS}
                        className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-semibold glass-chip text-white"
                      >
                        {featuredProject.metricHighlight}
                      </span>
                    </div>

                    <div className="mt-4" style={BODY_SANS}>
                      <p className="text-[14.5px] leading-relaxed text-[#E6EDF7]/90 font-normal">
                        {featuredProject.descriptionLines[0]}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5" style={LABEL_SANS}>
                        {featuredProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md text-[11.5px] font-medium glass-chip text-[#E6EDF7]/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div
                        style={LABEL_SANS}
                        className="mt-4 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#A7A3C7]"
                      >
                        <span className="font-medium">By {featuredProject.builtBy.join(' · ')}</span>
                        <span className="inline-flex items-center gap-1 text-[#67E8F9] font-semibold group-hover:translate-x-0.5 transition-transform">
                          Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        {/* Project Detail Modal on Click */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              key="project-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                key="project-modal-card"
                initial={{ opacity: 0, y: 18, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={LIST_SPRING}
                style={BODY_SANS}
                className="relative max-w-2xl w-full rounded-2xl glass glass-flat glow-violet p-6 sm:p-8 text-[#E6EDF7] max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E6EDF7] cursor-pointer transition-colors"
                  aria-label="Close project modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2 mb-2" style={LABEL_SANS}>
                  <span
                    className="px-3 py-1 rounded text-xs font-bold uppercase text-white"
                    style={{ backgroundColor: selectedProject.verticalColor }}
                  >
                    {selectedProject.vertical}
                  </span>
                  <span className="text-xs font-medium text-[#A7A3C7]">
                    {selectedProject.badge}
                  </span>
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                  {selectedProject.title}
                </h3>

                <div
                  className={`w-full h-44 rounded-xl bg-gradient-to-br ${selectedProject.previewGradient} flex items-center justify-center p-4 my-5 border border-white/10`}
                >
                  {renderIllustration(selectedProject.illustrationSvg)}
                </div>

                <div className="space-y-4">
                  <div>
                    <h4
                      style={LABEL_SANS}
                      className="text-xs font-bold uppercase text-[#67E8F9] tracking-wider mb-2"
                    >
                      What we learned along the way:
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#A7A3C7]">
                      {selectedProject.learnedTakeaways.map((point, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-[#67E8F9] mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4
                      style={LABEL_SANS}
                      className="text-xs font-bold uppercase text-white tracking-wider mb-1"
                    >
                      Built by the squad:
                    </h4>
                    <p className="text-xs sm:text-sm font-medium text-[#A7A3C7]">
                      {selectedProject.builtBy.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between" style={LABEL_SANS}>
                    <HoverBorderGradient
                      as="a"
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      accentColor={selectedProject.verticalColor}
                      containerClassName="rounded-full"
                      innerBgClassName="bg-[#0B0A16]"
                      className="inline-flex items-center gap-2 px-5 py-2 text-[#E6EDF7] text-xs font-bold cursor-pointer"
                    >
                      <Github className="w-4 h-4" />
                      <span>Inspect GitHub Repo</span>
                    </HoverBorderGradient>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="text-xs font-medium text-[#A7A3C7] hover:text-white cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}

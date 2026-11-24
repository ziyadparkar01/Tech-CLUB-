import { useState } from 'react';
import { ArrowUpRight, ExternalLink, X, Terminal, Cpu, Globe, Trophy, Radio } from 'lucide-react';
import { PROJECTS, type Project } from '../../data/club';
import { filterProjects } from '../../utils/clubUtils';

interface BstackProjectsProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const PROJECT_FILTERS = ['ALL', 'B/Uild', 'B/Hack', 'B/Algo', 'B/Dev'];

const ARCH_SPECS: Record<string, { label: string; rows: [string, string][] }> = {
  'proj-3': {
    label: 'Docker Sandbox Architecture',
    rows: [
      ['Runtime Isolation', 'cgroups v2 · 256MB'],
      ['Diff Transport', 'WebSockets · -84% payload'],
      ['Peak Concurrency', '500+ simultaneous duels'],
    ],
  },
  'proj-4': {
    label: 'Peer-to-Peer LAN Engine',
    rows: [
      ['Cipher Suite', 'ChaCha20-Poly1305'],
      ['Discovery', 'Multicast DNS + STUN'],
      ['Sustained Speed', '90 MB/s campus LAN'],
    ],
  },
  'proj-5': {
    label: 'Sub-GHz Environmental Mesh',
    rows: [
      ['Radio Protocol', 'Zigbee + Nordic nRF52'],
      ['Power Budget', 'Solar + adaptive sleep'],
      ['Field Rating', 'IP67 sealed enclosures'],
    ],
  },
};

function ProjectVisualFallback({ project }: { project: Project }) {
  const IconMap = {
    rover: Cpu,
    code: Terminal,
    cloud: Globe,
    trophy: Trophy,
    iot: Radio,
  };
  const Icon = IconMap[project.illustrationSvg];
  const spec = ARCH_SPECS[project.id];

  return (
    <div className="w-full h-full min-h-[210px] bg-white flex flex-col justify-between p-6 border-b border-black/[0.06]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${project.verticalColor}16`, color: project.verticalColor }}
          >
            <Icon className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-[14px] text-[#0D0E12]">
            {spec?.label ?? project.badge}
          </span>
        </div>
        <span className="font-mono text-[11.5px] text-[#6E7382]">{project.badge}</span>
      </div>

      <dl className="mt-4 divide-y divide-black/[0.05] text-[12.5px]">
        {(spec?.rows ?? [
          ['Vertical', project.vertical],
          ['Highlight', project.metricHighlight],
        ]).map(([key, val]) => (
          <div key={key} className="py-2 flex items-center justify-between gap-3">
            <dt className="text-[#6E7382]">{key}</dt>
            <dd className="font-mono font-medium text-[#0D0E12] text-right tabular-nums">{val}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function BstackProjects({ activeFilter, onFilterChange }: BstackProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  return (
    <section
      id="projects"
      aria-label="Shipped Projects"
      className="w-full py-16 md:py-24 bg-white border-y border-black/[0.05]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] text-[#5B606E] mb-3">
              <span className="font-mono text-[#0D0E12] font-medium">(03)</span>
              <span aria-hidden="true">/</span>
              <span>{visibleProjects.length} student builds in archive</span>
            </div>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.05] tracking-[-0.035em] text-[#0D0E12] [text-wrap:balance]">
              Real hardware, open-source daemons, and live campus tools.
            </h2>
          </div>

          {/* Filter Control */}
          <div
            role="group"
            aria-label="Filter projects by vertical"
            className="inline-flex items-center gap-1 bg-[#F4F5F7] rounded-full p-1.5 self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => onFilterChange(filter)}
                  className={`px-4 py-1.5 rounded-full text-[13.5px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D633A8] ${
                    isActive
                      ? 'bg-[#B4F6CE] text-[#0D0E12] font-semibold'
                      : 'text-[#4B505E] hover:text-[#0D0E12] font-medium'
                  }`}
                >
                  {filter === 'ALL' ? 'All Builds' : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        {visibleProjects.length === 0 ? (
          <div className="rounded-[24px] bg-[#F4F5F7] p-12 text-center">
            <p className="text-[16px] text-[#4B505E]">No builds found for this filter yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {visibleProjects.map((project, index) => {
              const isSpotlight = index === 0 && visibleProjects.length > 1;
              const colSpan = isSpotlight
                ? 'md:col-span-2 lg:col-span-7'
                : index === 1 && visibleProjects.length > 1
                  ? 'md:col-span-2 lg:col-span-5'
                  : 'md:col-span-1 lg:col-span-4';

              const showImage = Boolean(project.imageUrl && !failedImages[project.id]);

              return (
                <article
                  key={project.id}
                  className={`${colSpan} group rounded-[26px] bg-[#F4F5F7] border border-black/[0.06] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1`}
                >
                  <div>
                    {/* Media / Technical Preview */}
                    <div className={isSpotlight ? 'aspect-[16/10] w-full overflow-hidden bg-[#EAECEF]' : 'aspect-[16/10] w-full overflow-hidden bg-[#EAECEF]'}>
                      {showImage ? (
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <ProjectVisualFallback project={project} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center gap-2 text-[12.5px] text-[#5B606E] mb-2">
                        <span className="font-semibold text-[#0D0E12]">{project.vertical}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.metricHighlight}</span>
                      </div>

                      <h3 className="font-display font-extrabold text-[22px] sm:text-[24px] tracking-[-0.025em] text-[#0D0E12] leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-[15px] leading-[1.55] text-[#454A58] mt-2.5">
                        {project.summary}
                      </p>

                      <p className="text-[13px] font-mono text-[#6E7382] mt-4">
                        {project.tags.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="px-6 sm:px-7 pb-6 pt-3 flex items-center justify-between gap-4 border-t border-black/[0.05]">
                    <span className="text-[13px] text-[#5B606E] truncate">
                      Built by {project.builtBy.join(', ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0D0E12] hover:text-[#D633A8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Read breakdown</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Project Breakdown Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-[28px] border border-black/[0.08] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/[0.06]">
              <div>
                <p className="text-[13px] text-[#5B606E]">
                  <span className="font-semibold text-[#0D0E12]">{selectedProject.vertical}</span>
                  {' · '}
                  {selectedProject.badge}
                  {' · '}
                  {selectedProject.metricHighlight}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display font-extrabold text-[26px] sm:text-[30px] tracking-[-0.03em] text-[#0D0E12] mt-1"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project breakdown"
                className="w-10 h-10 rounded-full bg-[#F4F5F7] hover:bg-[#E6E8EE] text-[#0D0E12] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-[15px] leading-[1.6] text-[#2F333F]">
              {selectedProject.descriptionLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-[#F4F5F7] p-5">
              <p className="text-[13px] font-semibold text-[#0D0E12] mb-2.5">
                Engineering takeaways
              </p>
              <ul className="space-y-2 text-[14px] text-[#3F4452]">
                {selectedProject.learnedTakeaways.map((item, idx) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-[12px] text-[#D633A8] font-semibold mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 text-[14px] text-[#555A68]">
              <strong className="text-[#0D0E12]">Field note:</strong> {selectedProject.funFact}
            </div>

            <div className="mt-7 pt-5 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
              <div className="text-[13px] text-[#5B606E]">
                Contributors: <span className="text-[#0D0E12] font-medium">{selectedProject.builtBy.join(', ')}</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] bg-[#D633A8] hover:bg-[#BA2690] text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
                >
                  <span>View repository</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

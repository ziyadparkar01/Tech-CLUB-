import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '../../data/club';
import { filterTeamMembers } from '../../utils/clubUtils';

const CREW_FILTERS = ['ALL', 'LEADS', 'B/Algo', 'B/Uild', 'B/Hack', 'B/Dev'];

export default function BstackCrew() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(TEAM_MEMBERS[0]?.id ?? null);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const visibleMembers: TeamMember[] =
    activeFilter === 'LEADS'
      ? TEAM_MEMBERS.filter((m) => m.isLead)
      : filterTeamMembers(TEAM_MEMBERS, activeFilter);

  return (
    <section
      id="crew"
      aria-label="Bstack Crew"
      className="w-full py-16 md:py-24 bg-white border-y border-black/[0.05]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] text-[#5B606E] mb-3">
              <span className="font-mono text-[#0D0E12] font-medium">(05)</span>
              <span aria-hidden="true">/</span>
              <span>{visibleMembers.length} student leads & core builders</span>
            </div>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.05] tracking-[-0.035em] text-[#0D0E12] [text-wrap:balance]">
              Meet the builders behind Bstack.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter crew members"
            className="inline-flex items-center gap-1 bg-[#F4F5F7] rounded-full p-1.5 self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {CREW_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-[13.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#B4F6CE] text-[#0D0E12] font-semibold'
                      : 'text-[#4B505E] hover:text-[#0D0E12] font-medium'
                  }`}
                >
                  {filter === 'ALL' ? 'All Crew' : filter === 'LEADS' ? 'Vertical Leads' : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crew Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {visibleMembers.map((member) => {
            const isExpanded = expandedId === member.id;
            const showPhoto = Boolean(member.photoUrl && !failedPhotos[member.id]);

            return (
              <article
                key={member.id}
                className="rounded-[24px] bg-[#F4F5F7] border border-black/[0.06] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    {showPhoto ? (
                      <img
                        src={member.photoUrl}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedPhotos((prev) => ({ ...prev, [member.id]: true }))
                        }
                        className="w-13 h-13 rounded-2xl object-cover bg-[#E5E7EB] shrink-0"
                      />
                    ) : (
                      <div
                        className="w-13 h-13 rounded-2xl flex items-center justify-center font-display font-bold text-[15px] text-white shrink-0"
                        style={{ backgroundColor: member.avatarColor }}
                        aria-hidden="true"
                      >
                        {member.avatarSeed}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-[17px] text-[#0D0E12] truncate">
                        {member.name}
                      </h3>
                      <p className="text-[13px] text-[#5B606E] truncate">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-[13px] font-mono text-[#5B606E] mt-4">
                    {member.verticals.join(' · ')} · Since {member.memberSince}
                  </p>

                  <p className="text-[14.5px] leading-[1.55] text-[#353945] mt-3">
                    {member.description}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-black/[0.06] space-y-3.5">
                      <div>
                        <p className="text-[12px] font-semibold text-[#5B606E]">What I build</p>
                        <p className="text-[13.5px] leading-[1.5] text-[#1D2029] mt-0.5">
                          {member.whatIBuild}
                        </p>
                      </div>

                      <div>
                        <p className="text-[12px] font-semibold text-[#5B606E] mb-2">Core stack</p>
                        <div className="space-y-2">
                          {member.skills.map((skill) => (
                            <div key={skill.label}>
                              <div className="flex items-center justify-between text-[12px] text-[#3F4452] mb-1">
                                <span>{skill.label}</span>
                                <span className="font-mono tabular-nums">{skill.level}%</span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-black/[0.07] overflow-hidden">
                                <div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${skill.level}%`,
                                    backgroundColor: member.avatarColor,
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="text-[13px] text-[#555A68]">
                        <strong className="text-[#0D0E12]">Fun fact:</strong> {member.funFact}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-black/[0.06] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : member.id)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0D0E12] hover:text-[#D633A8] transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? 'Hide profile' : 'View profile'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  <a
                    href={member.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on GitHub`}
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#5B606E] hover:text-[#0D0E12] transition-colors"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

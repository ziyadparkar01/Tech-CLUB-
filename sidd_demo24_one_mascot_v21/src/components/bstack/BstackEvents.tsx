import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { EVENTS, type ClubEvent } from '../../data/club';
import { categorizeEvents, computeCountdown } from '../../utils/clubUtils';

interface BstackEventsProps {
  onReserveEvent: (event: ClubEvent) => void;
}

export default function BstackEvents({ onReserveEvent }: BstackEventsProps) {
  const [viewMode, setViewMode] = useState<'upcoming' | 'archive'>('upcoming');
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const { heroEvent, upcomingEvents, completedEvents } = useMemo(
    () => categorizeEvents(EVENTS, new Date(nowMs)),
    [nowMs],
  );

  const countdown = useMemo(
    () => computeCountdown(heroEvent.targetIso, new Date(nowMs)),
    [heroEvent.targetIso, nowMs],
  );

  const visibleList = viewMode === 'upcoming' ? upcomingEvents : completedEvents;

  return (
    <section
      id="events"
      aria-label="Campus Events & Schedule"
      className="w-full py-16 md:py-24"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] text-[#5B606E] mb-3">
              <span className="font-mono text-[#0D0E12] font-medium">(04)</span>
              <span aria-hidden="true">/</span>
              <span>Workshops, sprints, and inter-college arenas</span>
            </div>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.05] tracking-[-0.035em] text-[#0D0E12] [text-wrap:balance]">
              Upcoming sprints and campus build nights.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter events timeline"
            className="inline-flex items-center gap-1 bg-white rounded-full p-1.5 border border-black/[0.05] shadow-[0_2px_14px_rgba(13,14,18,0.04)] self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode('upcoming')}
              className={`px-4 py-1.5 rounded-full text-[13.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'upcoming'
                  ? 'bg-[#B4F6CE] text-[#0D0E12] font-semibold'
                  : 'text-[#4B505E] hover:text-[#0D0E12] font-medium'
              }`}
            >
              Upcoming ({upcomingEvents.length + 1})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('archive')}
              className={`px-4 py-1.5 rounded-full text-[13.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'archive'
                  ? 'bg-[#B4F6CE] text-[#0D0E12] font-semibold'
                  : 'text-[#4B505E] hover:text-[#0D0E12] font-medium'
              }`}
            >
              Past Archive ({completedEvents.length})
            </button>
          </div>
        </div>

        {/* Featured Next Mission Card */}
        {viewMode === 'upcoming' && (
          <div className="rounded-[28px] bg-white border border-black/[0.06] p-7 sm:p-10 mb-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#5B606E] mb-3">
                <span className="font-semibold text-[#D633A8]">Next Flagship Event</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#0D0E12]">{heroEvent.vertical}</span>
                {heroEvent.missionNumber && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{heroEvent.missionNumber}</span>
                  </>
                )}
              </div>

              <h3 className="font-display font-extrabold text-[26px] sm:text-[34px] leading-[1.1] tracking-[-0.03em] text-[#0D0E12] [text-wrap:balance]">
                {heroEvent.title}
              </h3>

              <p className="text-[15.5px] leading-[1.55] text-[#454A58] mt-3.5 max-w-[60ch]">
                {heroEvent.note}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-[#3F4452]">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#D633A8]" />
                  <span>{heroEvent.dateStr}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#12B96B]" />
                  <span>{heroEvent.location}</span>
                </span>
              </div>
            </div>

            {/* Live Countdown + Reserve CTA */}
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-6 lg:border-l lg:border-black/[0.06] lg:pl-8">
              <div className="w-full">
                <p className="text-[12.5px] font-medium text-[#5B606E] mb-3 lg:text-right">
                  {countdown.isLive
                    ? 'Event in progress now'
                    : countdown.isPast
                      ? 'Registration closed'
                      : 'Countdown to kickoff'}
                </p>
                <div className="grid grid-cols-4 gap-2.5">
                  {[
                    { value: countdown.dd, label: 'Days' },
                    { value: countdown.hh, label: 'Hours' },
                    { value: countdown.mm, label: 'Min' },
                    { value: countdown.ss, label: 'Sec' },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-2xl bg-[#F4F5F7] py-3.5 px-2 text-center"
                    >
                      <div className="font-display font-extrabold text-[24px] sm:text-[28px] leading-none text-[#0D0E12] tabular-nums">
                        {unit.value}
                      </div>
                      <div className="text-[11.5px] text-[#6E7382] mt-1.5">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onReserveEvent(heroEvent as ClubEvent)}
                className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-[16px] bg-[#D633A8] hover:bg-[#BA2690] text-white font-semibold text-[14.5px] shadow-[0_12px_24px_-8px_rgba(214,51,168,0.45)] transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Reserve a spot</span>
                <span className="w-9 h-9 rounded-[10px] bg-white text-[#0D0E12] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Schedule Rows */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visibleList.map((evt) => (
            <article
              key={evt.id}
              className="rounded-[24px] bg-white border border-black/[0.06] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[12.5px] text-[#5B606E] mb-3">
                  <span className="font-semibold text-[#0D0E12]">{evt.vertical}</span>
                  <span>{evt.dateStr}</span>
                </div>
                <h3 className="font-display font-bold text-[19px] leading-snug tracking-[-0.02em] text-[#0D0E12]">
                  {evt.title}
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[#4E5361] mt-2.5">
                  {evt.note}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-center justify-between gap-3">
                <span className="text-[13px] text-[#5B606E] truncate">{evt.location}</span>
                {viewMode === 'upcoming' ? (
                  <button
                    type="button"
                    onClick={() => onReserveEvent(evt as ClubEvent)}
                    className="text-[13.5px] font-semibold text-[#D633A8] hover:text-[#0D0E12] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    RSVP
                  </button>
                ) : (
                  <span className="text-[12.5px] font-mono text-[#6E7382] whitespace-nowrap shrink-0">
                    Completed
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

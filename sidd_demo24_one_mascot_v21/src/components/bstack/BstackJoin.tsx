import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { ClubEvent, Vertical } from '../../data/club';
import {
  createApplicationCode,
  validateJoinApplication,
  type JoinValidationErrors,
} from '../../utils/bstackForm';

interface BstackJoinProps {
  rsvpEvent: ClubEvent | null;
  onClearRsvpEvent: () => void;
}

const VERTICAL_CHOICES: { id: Vertical['id']; label: string; hint: string }[] = [
  { id: 'B/Algo', label: 'B/Algo', hint: 'Algorithms & CP' },
  { id: 'B/Uild', label: 'B/Uild', hint: 'Robotics & Hardware' },
  { id: 'B/Hack', label: 'B/Hack', hint: 'Hackathon Squads' },
  { id: 'B/Dev', label: 'B/Dev', hint: 'Web & Open Source' },
];

const BATCH_OPTIONS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export default function BstackJoin({ rsvpEvent, onClearRsvpEvent }: BstackJoinProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [batchYear, setBatchYear] = useState('2nd Year');
  const [vertical, setVertical] = useState<Vertical['id']>('B/Dev');
  const [buildPitch, setBuildPitch] = useState('');
  const [errors, setErrors] = useState<JoinValidationErrors>({});
  const [submitted, setSubmitted] = useState<{
    code: string;
    name: string;
    vertical: Vertical['id'];
    eventTitle?: string;
  } | null>(null);

  useEffect(() => {
    if (rsvpEvent && rsvpEvent.vertical !== 'All') {
      setVertical(rsvpEvent.vertical);
    }
  }, [rsvpEvent]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateJoinApplication({
      fullName,
      email,
      batchYear,
      vertical,
      buildPitch,
      rsvpEventTitle: rsvpEvent?.title,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const code = createApplicationCode(vertical, fullName);
    setSubmitted({
      code,
      name: fullName.trim(),
      vertical,
      eventTitle: rsvpEvent?.title,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setFullName('');
    setEmail('');
    setBuildPitch('');
    setErrors({});
    onClearRsvpEvent();
  };

  return (
    <section
      id="join"
      aria-label="Join Bstack"
      className="w-full py-16 md:py-24"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="rounded-[32px] bg-white border border-black/[0.06] p-7 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-3 text-[13px] text-[#5B606E] mb-4">
                <span className="font-mono text-[#0D0E12] font-medium">(06)</span>
                <span aria-hidden="true">/</span>
                <span>Open to all Bosscoder batches</span>
              </div>

              <h2 className="font-display font-extrabold text-[clamp(2rem,3.4vw,3rem)] leading-[1.06] tracking-[-0.035em] text-[#0D0E12] [text-wrap:balance]">
                Ready to ship something real this semester?
              </h2>

              <p className="text-[16px] leading-[1.6] text-[#4E5361] mt-4 max-w-[44ch]">
                No prior hackathon trophies required. Pick a starting vertical, show up to weekly lab nights, and build alongside 140+ student engineers.
              </p>

              <div className="mt-8 space-y-4 pt-6 border-t border-black/[0.06]">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[14px] text-[#5B606E]">Weekly build sessions</span>
                  <span className="font-display font-bold text-[15px] text-[#0D0E12]">Tue – Fri evenings</span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[14px] text-[#5B606E]">Hardware & lab access</span>
                  <span className="font-display font-bold text-[15px] text-[#0D0E12]">Maker Garage + Lab 402</span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[14px] text-[#5B606E]">Membership fee</span>
                  <span className="font-display font-bold text-[15px] text-[#0D0E12]">Free for all students</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                className="rounded-[24px] bg-[#F4F5F7] border border-black/[0.06] p-7 sm:p-9"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#B4F6CE] text-[#0D0E12] flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="font-mono text-[13px] text-[#5B606E]">
                  Confirmation ID · {submitted.code}
                </p>
                <h3 className="font-display font-extrabold text-[26px] tracking-[-0.03em] text-[#0D0E12] mt-1">
                  Welcome to Bstack, {submitted.name}.
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-[#454A58] mt-3">
                  Your interest for <strong className="text-[#0D0E12]">{submitted.vertical}</strong>
                  {submitted.eventTitle ? (
                    <>
                      {' '}and RSVP for <strong className="text-[#0D0E12]">{submitted.eventTitle}</strong>
                    </>
                  ) : null}{' '}
                  has been recorded. The vertical lead will reach out before the next weekly build session.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 px-5 py-2.5 rounded-[12px] bg-[#0D0E12] hover:bg-[#D633A8] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {rsvpEvent && (
                  <div className="rounded-2xl bg-[#B4F6CE]/55 border border-[#12B96B]/25 px-4 py-3 flex items-center justify-between gap-3">
                    <p className="text-[13.5px] text-[#0D0E12]">
                      <strong>Event RSVP:</strong> {rsvpEvent.title} ({rsvpEvent.dateStr})
                    </p>
                    <button
                      type="button"
                      onClick={onClearRsvpEvent}
                      aria-label="Clear selected event RSVP"
                      className="w-7 h-7 rounded-full hover:bg-black/10 flex items-center justify-center text-[#0D0E12] shrink-0 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="join-name"
                      className="block text-[13.5px] font-semibold text-[#0D0E12] mb-1.5"
                    >
                      Full name
                    </label>
                    <input
                      id="join-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g. Riya Patel"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full rounded-[14px] bg-[#F4F5F7] border border-black/[0.08] px-4 py-3 text-[15px] text-[#0D0E12] placeholder:text-[#8A909E] focus:outline-none focus:border-[#D633A8] focus:bg-white transition-colors"
                    />
                    {errors.fullName && (
                      <p className="text-[12.5px] text-[#C81E56] mt-1.5">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-email"
                      className="block text-[13.5px] font-semibold text-[#0D0E12] mb-1.5"
                    >
                      College email
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="riya@bosscoder.edu"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-[14px] bg-[#F4F5F7] border border-black/[0.08] px-4 py-3 text-[15px] text-[#0D0E12] placeholder:text-[#8A909E] focus:outline-none focus:border-[#D633A8] focus:bg-white transition-colors"
                    />
                    {errors.email && (
                      <p className="text-[12.5px] text-[#C81E56] mt-1.5">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Batch Year */}
                <div>
                  <label
                    htmlFor="join-batch"
                    className="block text-[13.5px] font-semibold text-[#0D0E12] mb-1.5"
                  >
                    Academic year
                  </label>
                  <select
                    id="join-batch"
                    value={batchYear}
                    onChange={(e) => setBatchYear(e.target.value)}
                    className="w-full rounded-[14px] bg-[#F4F5F7] border border-black/[0.08] px-4 py-3 text-[15px] text-[#0D0E12] focus:outline-none focus:border-[#D633A8] focus:bg-white transition-colors"
                  >
                    {BATCH_OPTIONS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Vertical Picker */}
                <div>
                  <span className="block text-[13.5px] font-semibold text-[#0D0E12] mb-2">
                    Primary vertical
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {VERTICAL_CHOICES.map((choice) => {
                      const isSelected = vertical === choice.id;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() => setVertical(choice.id)}
                          aria-pressed={isSelected}
                          className={`rounded-[14px] px-3.5 py-3 text-left border transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#B4F6CE] border-[#12B96B]/40 text-[#0D0E12]'
                              : 'bg-[#F4F5F7] border-black/[0.06] text-[#3F4452] hover:bg-[#EAECEF]'
                          }`}
                        >
                          <div className="font-display font-bold text-[14.5px] text-[#0D0E12]">
                            {choice.label}
                          </div>
                          <div className="text-[12px] text-[#4E5361] mt-0.5 truncate">
                            {choice.hint}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pitch */}
                <div>
                  <label
                    htmlFor="join-pitch"
                    className="block text-[13.5px] font-semibold text-[#0D0E12] mb-1.5"
                  >
                    What do you want to build or learn at Bstack?
                  </label>
                  <textarea
                    id="join-pitch"
                    rows={3}
                    value={buildPitch}
                    onChange={(e) => {
                      setBuildPitch(e.target.value);
                      if (errors.buildPitch) setErrors((prev) => ({ ...prev, buildPitch: undefined }));
                    }}
                    placeholder="Tell us about a project idea, stack you want to learn, or hardware you want to solder."
                    aria-invalid={Boolean(errors.buildPitch)}
                    className="w-full rounded-[14px] bg-[#F4F5F7] border border-black/[0.08] px-4 py-3 text-[15px] text-[#0D0E12] placeholder:text-[#8A909E] focus:outline-none focus:border-[#D633A8] focus:bg-white transition-colors resize-none"
                  />
                  {errors.buildPitch && (
                    <p className="text-[12.5px] text-[#C81E56] mt-1.5">{errors.buildPitch}</p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[13px] text-[#6E7382]">
                    Responses go directly to Bstack vertical leads.
                  </p>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-[16px] bg-[#D633A8] hover:bg-[#BA2690] text-white font-semibold text-[15px] shadow-[0_14px_28px_-8px_rgba(214,51,168,0.48)] transition-all duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <span>{rsvpEvent ? 'Confirm RSVP & Join' : 'Submit application'}</span>
                    <span className="w-9 h-9 rounded-[11px] bg-white text-[#0D0E12] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

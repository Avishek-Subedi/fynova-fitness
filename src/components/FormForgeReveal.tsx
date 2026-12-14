import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Barbell, Brain, CheckCircle, Lightning, Trophy, Warning } from '@phosphor-icons/react';
import { FORMFORGE_APP } from '../data/apps';

const FORMFORGE_GALLERY = [
  {
    id: 'deadlift',
    label: 'Lagging-Lift Diagnostics',
    src: '/assets/gym/deadlift-chalk.jpg',
    alt: 'Lifter preparing a heavy barbell deadlift surrounded by chalk smoke',
    caption: 'Every session recalculates your next target load and flags exactly why a lift stalled.',
  },
  {
    id: 'squat',
    label: 'Hypertrophy & Strength Splits',
    src: '/assets/gym/squat-rack.jpg',
    alt: 'Athlete performing a deep barbell back squat inside a power rack',
    caption: 'Adapts Push/Pull/Legs and custom splits to Commercial Gym, Home Gym, or minimal gear.',
  },
  {
    id: 'barbell',
    label: 'Gym Volume Leaderboards',
    src: '/assets/gym/loaded-barbell.jpg',
    alt: 'Loaded competition iron plates on a steel barbell resting on rubber flooring',
    caption: 'Join gyms like Iron Temple or Titan Gym and track weekly total kg lifted Mon to Sun.',
  },
  {
    id: 'studio',
    label: 'Photo Composition Engine',
    src: '/assets/gym/gym-studio.jpg',
    alt: 'Minimal dark strength studio with power rack and warm city window light',
    caption: 'Guided body-silhouette captures track composition and symmetry alongside manual measurements.',
  },
];

export function FormForgeReveal() {
  const reduce = useReducedMotion();
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [liftExpanded, setLiftExpanded] = useState(false);

  // Accessible Waitlist state
  const [email, setEmail] = useState('');
  const [device, setDevice] = useState<'iOS' | 'Android' | 'Both'>('Both');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('fynova-formforge-waitlist');
      if (saved) setSubmittedEmail(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const activePhoto = FORMFORGE_GALLERY[activePhotoIdx];

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Enter a valid email address so we can send your launch invite.');
      return;
    }
    setError('');
    setSubmittedEmail(cleaned);
    try {
      localStorage.setItem('fynova-formforge-waitlist', cleaned);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <section id="formforge" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Eyebrow 3 of 3 on entire page */}
          <span className="inline-flex items-center rounded-full border border-[var(--line-strong)] bg-[var(--surface-elevated)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Coming Next
          </span>
          <div className="mt-5 flex items-center gap-4">
            <img
              src={FORMFORGE_APP.icon}
              alt="FormForge app icon"
              className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl object-cover border border-[var(--line-strong)] shadow-sm"
            />
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.04] text-[var(--ink-primary)]">
              FormForge. Know your body before you train.
            </h2>
          </div>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
            Our upcoming flagship gym engine pairs photo body-composition scanning with adaptive load progression, AI coaching, and local gym volume challenges.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clean Editorial Gallery + Interactive Thumbnails */}
          <div className="lg:col-span-7 bezel-outer">
            <div className="bezel-inner overflow-hidden p-4 sm:p-5">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[1.4rem] bg-[#0b0c0f]">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  initial={reduce ? false : { opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-4 px-1">
                <div className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                  {activePhoto.label}
                </div>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">{activePhoto.caption}</p>
              </div>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {FORMFORGE_GALLERY.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`overflow-hidden rounded-2xl border p-1 transition-all duration-200 focus:outline-none ${
                      idx === activePhotoIdx
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--line-subtle)] bg-[var(--surface-page)] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0b0c0f]">
                      <img src={item.src} alt={item.label} loading="lazy" className="h-full w-full object-cover" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive FormForge Feature Preview + Accessible Early Access Form */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Real FormForge Interactive Diagnostic Card */}
            <div className="bezel-outer">
              <div className="bezel-inner p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Warning size={20} weight="bold" className="text-[var(--accent)] shrink-0" />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                        Deadlift is lagging
                      </h3>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        Progress is behind your other compound lifts.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLiftExpanded((prev) => !prev)}
                    className="rounded-full border border-[var(--line-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap hover:border-[var(--accent)]"
                  >
                    {liftExpanded ? 'Hide Fix' : 'See Why'}
                  </button>
                </div>

                {liftExpanded && (
                  <div className="mt-4 rounded-2xl border border-[var(--line-subtle)] bg-[var(--surface-page)] p-4 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    FormForge detects lower-back fatigue from high weekly squat volume and recommends swapping one heavy hinge day for Romanian Deadlifts at 82% load with 90s rest.
                  </div>
                )}

                <div className="mt-5 grid grid-cols-1 gap-3 pt-5 border-t border-[var(--line-subtle)]">
                  {[
                    { icon: Brain, title: 'AI Coach & TDEE Engine', desc: 'Sets calories, split emphasis, and safe load progression.' },
                    { icon: Barbell, title: 'Instant Exercise Swaps', desc: 'Reorder workouts or swap seated press and rack movements live.' },
                    { icon: Trophy, title: 'XP, Streaks & Lift Ranks', desc: 'Bodyweight-relative ranks and weekly gym kg leaderboards.' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-recessed)] text-[var(--accent)]">
                          <Icon size={16} weight="bold" />
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-[var(--ink-primary)]">{item.title}</div>
                          <div className="text-xs text-[var(--ink-secondary)]">{item.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Accessible Early Access Waitlist Form */}
            <div className="bezel-outer">
              <div className="bezel-inner p-6">
                {submittedEmail ? (
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2.5 text-[var(--accent)]">
                      <CheckCircle size={22} weight="fill" />
                      <span className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                        You are on the FormForge list
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      We saved <span className="font-semibold text-[var(--ink-primary)]">{submittedEmail}</span> for early {device === 'Both' ? 'iOS and Android' : device} beta access when FormForge opens on the stores.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedEmail(null);
                        setEmail('');
                      }}
                      className="mt-1 self-start text-xs font-semibold text-[var(--accent)] underline underline-offset-4"
                    >
                      Register another email
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleWaitlistSubmit} noValidate className="flex flex-col gap-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                        Reserve FormForge early access
                      </h3>
                      <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                        Get notified first when the App Store and Google Play links go live.
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="waitlist-email" className="text-sm font-semibold text-[var(--ink-primary)]">
                        Email address
                      </label>
                      <input
                        id="waitlist-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="alex@domain.com"
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? 'waitlist-error' : 'waitlist-helper'}
                        className="w-full rounded-2xl border border-[var(--line-strong)] bg-[var(--surface-page)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
                      />
                      <span id="waitlist-helper" className="text-xs text-[var(--ink-secondary)]">
                        Launch alert only. Zero spam.
                      </span>
                      {error && (
                        <span id="waitlist-error" role="alert" className="text-xs font-semibold text-[var(--accent)]">
                          {error}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-[var(--ink-primary)]">Preferred platform</span>
                      <div className="grid grid-cols-3 gap-2">
                        {(['iOS', 'Android', 'Both'] as const).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setDevice(opt)}
                            className={`rounded-full py-2 text-xs font-semibold transition-colors ${
                              device === opt
                                ? 'bg-[var(--ink-primary)] text-[var(--surface-page)]'
                                : 'border border-[var(--line-strong)] bg-[var(--surface-page)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="group mt-1 flex w-full items-center justify-between rounded-full bg-[var(--accent)] pl-6 pr-2 py-2 text-sm font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Lightning size={16} weight="fill" />
                        <span>Join Early Access</span>
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={15} weight="bold" />
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

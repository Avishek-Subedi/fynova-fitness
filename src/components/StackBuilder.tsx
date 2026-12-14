import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AppleLogo, ArrowUpRight, Check, GooglePlayLogo, QrCode } from '@phosphor-icons/react';
import { FITNESS_APPS, type FitnessApp } from '../data/apps';

interface StackBuilderProps {
  onOpenQr: (app: FitnessApp) => void;
}

type GoalChoice = 'cut' | 'muscle' | 'tone' | 'abs';
type SpaceChoice = 'home-none' | 'home-gear' | 'gym';
type FrictionChoice = 'nutrition' | 'consistency' | 'overload';

interface StackRecommendation {
  app: FitnessApp;
  role: string;
  reason: string;
}

const GOAL_OPTIONS: { id: GoalChoice; label: string }[] = [
  { id: 'cut', label: 'Lose Fat & Cut' },
  { id: 'muscle', label: 'Build Muscle' },
  { id: 'tone', label: 'Slim & Tone' },
  { id: 'abs', label: 'Carve 6-Pack Abs' },
];

const SPACE_OPTIONS: { id: SpaceChoice; label: string }[] = [
  { id: 'home-none', label: 'Home, Zero Gear' },
  { id: 'home-gear', label: 'Home + Dumbbells' },
  { id: 'gym', label: 'Full Commercial Gym' },
];

const FRICTION_OPTIONS: { id: FrictionChoice; label: string }[] = [
  { id: 'nutrition', label: 'Counting Calories' },
  { id: 'consistency', label: 'Staying Consistent' },
  { id: 'overload', label: 'Knowing What to Lift' },
];

export function StackBuilder({ onOpenQr }: StackBuilderProps) {
  const reduce = useReducedMotion();
  const [goal, setGoal] = useState<GoalChoice>('cut');
  const [space, setSpace] = useState<SpaceChoice>('home-none');
  const [friction, setFriction] = useState<FrictionChoice>('nutrition');

  const recommendations = useMemo<StackRecommendation[]>(() => {
    const byId = (id: FitnessApp['id']) => FITNESS_APPS.find((a) => a.id === id)!;
    const list: StackRecommendation[] = [];

    // 1. Primary training engine based on goal + training space
    if (goal === 'tone') {
      list.push({
        app: byId('workout-women'),
        role: 'Primary Training',
        reason: 'Matches your toning goal with guided sculpting, glutes, HIIT, and mobility flows.',
      });
    } else if (goal === 'muscle' || space === 'gym') {
      list.push({
        app: byId('workout-men'),
        role: 'Primary Training',
        reason: 'Covers structured muscle splits across chest, back, legs, and arms at home or in the gym.',
      });
    } else if (goal === 'abs') {
      list.push({
        app: byId('six-pack'),
        role: 'Primary Training',
        reason: 'Locks in a progressive 30-day abdominal circuit that takes 10 minutes without gear.',
      });
    } else {
      list.push({
        app: byId('home-workout'),
        role: 'Primary Training',
        reason: 'Turns tight living-room sessions into an offline daily fat-burn routine with zero gear.',
      });
    }

    // 2. Nutrition multiplier (FoodLens AI powers every goal, highlighted first when nutrition is friction)
    list.push({
      app: byId('foodlens'),
      role: friction === 'nutrition' ? 'Priority Fix' : 'Nutrition Anchor',
      reason: 'Eliminates manual food logging with one-photo calorie, protein, and macro tracking.',
    });

    // 3. Secondary synergy app so the visitor sees how the suite compounds
    if (space === 'gym' || friction === 'overload') {
      list.push({
        app: byId('formforge'),
        role: 'Next Upgrade',
        reason: 'Join early access for photo body-composition scans, lagging-lift fixes, and gym volume ranks.',
      });
    } else if (goal !== 'abs') {
      list.push({
        app: byId('six-pack'),
        role: '10-Min Core Add-On',
        reason: 'Stacks seamlessly onto mornings with short progressive core work and streak tracking.',
      });
    } else {
      list.push({
        app: byId('home-workout'),
        role: 'Full-Body Companion',
        reason: 'Pairs full-body calorie burn with your daily 30-day core schedule so abs become visible faster.',
      });
    }

    return list;
  }, [goal, space, friction]);

  return (
    <section id="stack-builder" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Eyebrow 2 of 3 on entire page */}
          <span className="inline-flex items-center rounded-full border border-[var(--line-strong)] bg-[var(--surface-elevated)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
            Personalized Routine
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-[var(--ink-primary)]">
            Build your exact Fynova app stack in three taps.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
            Training and nutrition multiply each other. Pick your setup below to see the ideal two or three apps for your day.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 3-Tap Selector Controls */}
          <div className="lg:col-span-5 bezel-outer">
            <div className="bezel-inner p-6 sm:p-8 flex flex-col gap-7">
              <div>
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">Primary goal</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {GOAL_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGoal(opt.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                        goal === opt.id
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'border border-[var(--line-subtle)] bg-[var(--surface-page)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--line-strong)]'
                      }`}
                    >
                      {goal === opt.id && <Check size={14} weight="bold" />}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[var(--line-subtle)]">
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">Where you train</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SPACE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSpace(opt.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                        space === opt.id
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'border border-[var(--line-subtle)] bg-[var(--surface-page)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--line-strong)]'
                      }`}
                    >
                      {space === opt.id && <Check size={14} weight="bold" />}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[var(--line-subtle)]">
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">Biggest daily friction</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FRICTION_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFriction(opt.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                        friction === opt.id
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'border border-[var(--line-subtle)] bg-[var(--surface-page)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--line-strong)]'
                      }`}
                    >
                      {friction === opt.id && <Check size={14} weight="bold" />}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Computed Stack Output */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {recommendations.map((rec, idx) => (
              <motion.div
                key={`${rec.app.id}-${goal}-${space}-${friction}`}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="bezel-outer"
              >
                <div className="bezel-inner p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <img
                      src={rec.app.icon}
                      alt={rec.app.name}
                      className="h-14 w-14 shrink-0 rounded-2xl object-cover border border-[var(--line-subtle)]"
                    />
                    <div>
                      <span className="font-mono text-xs font-semibold text-[var(--accent)]">{rec.role}</span>
                      <h3 className="mt-0.5 font-display text-xl font-semibold text-[var(--ink-primary)]">
                        {rec.app.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] max-w-[48ch]">
                        {rec.reason}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col items-stretch gap-2 shrink-0">
                    {rec.app.status === 'coming-soon' ? (
                      <a
                        href="#formforge"
                        className="group inline-flex items-center justify-between gap-3 rounded-full bg-[var(--accent)] pl-4 pr-1.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap hover:bg-[var(--accent-hover)]"
                      >
                        <span>Join Early Access</span>
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                          <ArrowUpRight size={13} weight="bold" />
                        </span>
                      </a>
                    ) : (
                      <>
                        {rec.app.iosUrl && (
                          <a
                            href={rec.app.iosUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap hover:bg-[var(--accent-hover)]"
                          >
                            <AppleLogo size={14} weight="fill" />
                            <span>App Store</span>
                          </a>
                        )}
                        {rec.app.androidUrl && (
                          <a
                            href={rec.app.androidUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--line-strong)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap hover:border-[var(--accent)]"
                          >
                            <GooglePlayLogo size={14} weight="fill" />
                            <span>Google Play</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenQr(rec.app)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--line-subtle)] px-4 py-1.5 text-xs font-medium text-[var(--ink-secondary)] whitespace-nowrap hover:border-[var(--accent)] hover:text-[var(--ink-primary)]"
                        >
                          <QrCode size={13} weight="bold" />
                          <span>Scan QR</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

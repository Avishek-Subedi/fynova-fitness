import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { AppleLogo, ArrowUpRight, GooglePlayLogo, QrCode, SlidersHorizontal } from '@phosphor-icons/react';
import { FITNESS_APPS, type FitnessApp } from '../data/apps';
import type { DevicePlatform } from '../hooks/usePlatform';

interface HeroSectionProps {
  platform: DevicePlatform;
  onOpenQr: (app: FitnessApp) => void;
}

const HERO_FEATURED_IDS: FitnessApp['id'][] = ['foodlens', 'workout-men', 'workout-women'];

export function HeroSection({ platform, onOpenQr }: HeroSectionProps) {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const featuredApps = HERO_FEATURED_IDS.map((id) => FITNESS_APPS.find((a) => a.id === id)!);
  const activeApp = featuredApps[activeIndex];

  // Continuous pointer parallax driven exclusively via MotionValues (zero React re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 22 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const primaryStoreHref =
    platform === 'android'
      ? activeApp.androidUrl || '#download-hub'
      : activeApp.iosUrl || activeApp.androidUrl || '#download-hub';

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] flex items-center pt-24 pb-16 sm:pb-20 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: strict 4-element hero stack */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            {/* Eyebrow 1 of 3 on entire page */}
            <span className="inline-flex items-center rounded-full border border-[var(--line-strong)] bg-[var(--surface-elevated)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
              Fynova Fitness Suite
            </span>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.6rem] font-semibold tracking-tight leading-[1.05] text-[var(--ink-primary)]">
              Six focused apps.
              <br />
              One stronger body.
            </h1>

            <p className="mt-5 max-w-[44ch] text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
              Scan meals in one photo, train anywhere without gear, and build strength on your exact schedule.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#download-hub"
                className="group inline-flex items-center gap-3 rounded-full bg-[var(--accent)] pl-6 pr-2 py-2 text-sm sm:text-base font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <span>Get the Apps</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={17} weight="bold" />
                </span>
              </a>

              <a
                href="#stack-builder"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--line-strong)] bg-[var(--surface-elevated)] px-6 py-3.5 text-sm sm:text-base font-semibold text-[var(--ink-primary)] whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[var(--accent)] active:scale-[0.98]"
              >
                <SlidersHorizontal size={17} weight="bold" className="text-[var(--accent)]" />
                <span>Build My Stack</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Kinetic interactive 3-phone physical cascade with REAL HD app UI */}
          <motion.div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <motion.div
              style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
              className="relative flex h-[410px] sm:h-[480px] w-full max-w-[340px] sm:max-w-[520px] items-center justify-center overflow-hidden sm:overflow-visible"
            >
              {featuredApps.map((app, idx) => {
                const offset = (idx - activeIndex + featuredApps.length) % featuredApps.length;
                const isFront = offset === 0;
                const isRight = offset === 1;

                const xPos = isFront ? 0 : isRight ? 92 : -92;
                const yPos = isFront ? 0 : 20;
                const scale = isFront ? 1 : 0.82;
                const rot = isFront ? 0 : isRight ? 5 : -5;
                const zIdx = isFront ? 3 : 1;

                return (
                  <motion.button
                    key={app.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Preview ${app.shortName} screen`}
                    animate={
                      reduce
                        ? { scale: isFront ? 1 : 0.84, opacity: isFront ? 1 : 0.55 }
                        : {
                            x: xPos,
                            y: yPos,
                            scale,
                            rotate: rot,
                            opacity: isFront ? 1 : 0.62,
                          }
                    }
                    transition={{ type: 'spring', stiffness: 170, damping: 24 }}
                    style={{ zIndex: zIdx }}
                    className={`absolute w-[186px] sm:w-[238px] rounded-[2.2rem] sm:rounded-[2.4rem] p-[6px] sm:p-[7px] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      isFront
                        ? 'bg-[var(--ink-primary)]/12 border border-[var(--line-strong)] shadow-[var(--shadow-elevated)]'
                        : 'bg-[var(--surface-shell)] border border-[var(--line-subtle)] cursor-pointer hover:opacity-85'
                    }`}
                  >
                    <div className="relative aspect-[9/19.2] w-full overflow-hidden rounded-[1.8rem] sm:rounded-[2rem] bg-[#0b0c0f]">
                      <img
                        src={app.screens[0].src}
                        alt={app.screens[0].alt}
                        loading="eager"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Interactive switcher bar below phone stage (never overlaid on screens) */}
            <div className="mt-5 w-full max-w-[540px] bezel-outer">
              <div className="bezel-inner flex flex-wrap items-center justify-center sm:justify-between gap-2.5 px-3.5 py-3">
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {featuredApps.map((app, idx) => {
                    const compactLabel =
                      app.id === 'foodlens' ? 'FoodLens' : app.id === 'workout-men' ? 'For Men' : 'For Women';
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                          idx === activeIndex
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                            : 'bg-[var(--surface-recessed)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <img
                          src={app.icon}
                          alt=""
                          aria-hidden="true"
                          className="h-4 w-4 rounded-md object-cover shrink-0"
                        />
                        <span>{compactLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={primaryStoreHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap hover:border-[var(--accent)]"
                  >
                    {platform === 'android' ? <GooglePlayLogo size={14} weight="fill" /> : <AppleLogo size={14} weight="fill" />}
                    <span>{platform === 'android' ? 'Google Play' : 'App Store'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenQr(activeApp)}
                    aria-label={`Show QR code for ${activeApp.shortName}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--accent)]"
                  >
                    <QrCode size={14} weight="bold" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

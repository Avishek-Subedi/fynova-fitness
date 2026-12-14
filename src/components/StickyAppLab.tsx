import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AppleLogo, ArrowUpRight, Check, GooglePlayLogo, QrCode } from '@phosphor-icons/react';
import { LIVE_APPS, type FitnessApp } from '../data/apps';
import type { DevicePlatform } from '../hooks/usePlatform';
import { Z_LAYERS } from '../constants/layers';

interface StickyAppLabProps {
  activeAppId: FitnessApp['id'];
  onActiveAppChange: (id: FitnessApp['id']) => void;
  platform: DevicePlatform;
  onOpenQr: (app: FitnessApp) => void;
}

export function StickyAppLab({
  activeAppId,
  onActiveAppChange,
  platform,
  onOpenQr,
}: StickyAppLabProps) {
  const reduce = useReducedMotion();
  const [screenIndexMap, setScreenIndexMap] = useState<Record<string, number>>({});
  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});

  const activeApp = LIVE_APPS.find((a) => a.id === activeAppId) || LIVE_APPS[0];
  const activeScreenIdx = screenIndexMap[activeApp.id] ?? 0;
  const activeScreen = activeApp.screens[activeScreenIdx] || activeApp.screens[0];

  // Observe visible app chapter with IntersectionObserver (zero scroll event listeners)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-app-id') as FitnessApp['id'] | null;
          if (id) onActiveAppChange(id);
        }
      },
      { rootMargin: '-32% 0px -42% 0px', threshold: [0.2, 0.5, 0.8] }
    );

    LIVE_APPS.forEach((app) => {
      const el = chapterRefs.current[app.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [onActiveAppChange]);

  const setScreenForApp = (appId: string, idx: number) => {
    setScreenIndexMap((prev) => ({ ...prev, [appId]: idx }));
  };

  return (
    <section id="apps" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Vertically stacked header - zero eyebrows, zero split-header clutter */}
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-[var(--ink-primary)]">
            Explore every live app before you install.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
            Each Fynova app solves one part of your training day cleanly instead of burying you in cluttered tabs.
          </p>
        </div>

        {/* Quick horizontal app jump pills */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {LIVE_APPS.map((app) => {
            const isSelected = app.id === activeApp.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  onActiveAppChange(app.id);
                  chapterRefs.current[app.id]?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
                }}
                className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  isSelected
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border border-[var(--line-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--line-strong)]'
                }`}
              >
                <img src={app.icon} alt="" aria-hidden="true" className="h-5 w-5 rounded-md object-cover" />
                <span>{app.shortName}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky left hardware phone lab (desktop) */}
          <div
            className="hidden lg:flex lg:col-span-5 flex-col items-center lg:sticky lg:top-24"
            style={{ zIndex: Z_LAYERS.stickyStage }}
          >
            <div className="bezel-outer w-full max-w-[344px]">
              <div className="bezel-inner p-5 flex flex-col items-center">
                {/* Active app strip above phone */}
                <div className="flex w-full items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeApp.icon}
                      alt={activeApp.shortName}
                      className="h-10 w-10 rounded-xl object-cover border border-[var(--line-subtle)]"
                    />
                    <div>
                      <div className="font-display text-base font-semibold text-[var(--ink-primary)]">
                        {activeApp.shortName}
                      </div>
                      <div className="font-mono text-xs text-[var(--ink-secondary)]">{activeApp.routineSlot}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenQr(activeApp)}
                    aria-label={`Scan QR code for ${activeApp.shortName}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--ink-primary)]"
                  >
                    <QrCode size={16} weight="bold" />
                  </button>
                </div>

                {/* Machined Titanium Phone Chassis */}
                <div className="w-[238px] rounded-[2.4rem] border border-[var(--line-strong)] bg-[#0f1116] p-[7px] shadow-[var(--shadow-elevated)]">
                  <div className="relative aspect-[9/19.2] w-full overflow-hidden rounded-[1.95rem] bg-[#0b0c0f]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={`${activeApp.id}-${activeScreen.id}`}
                        src={activeScreen.src}
                        alt={activeScreen.alt}
                        initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full w-full object-cover object-top"
                      />
                    </AnimatePresence>
                  </div>
                </div>

                {/* In-phone real screen switcher */}
                <div className="mt-5 flex w-full items-center justify-center gap-1.5">
                  {activeApp.screens.map((scr, idx) => (
                    <button
                      key={scr.id}
                      type="button"
                      onClick={() => setScreenForApp(activeApp.id, idx)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                        idx === activeScreenIdx
                          ? 'bg-[var(--ink-primary)] text-[var(--surface-page)]'
                          : 'bg-[var(--surface-recessed)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {scr.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: 5 live app chapters */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {LIVE_APPS.map((app) => {
              const isCurrent = app.id === activeApp.id;
              const currentMobileScreenIdx = screenIndexMap[app.id] ?? 0;
              const iosPrimary = platform === 'ios' && Boolean(app.iosUrl);
              const androidPrimary = platform === 'android' || !app.iosUrl;

              return (
                <article
                  key={app.id}
                  id={`app-${app.id}`}
                  data-app-id={app.id}
                  ref={(el) => {
                    chapterRefs.current[app.id] = el;
                  }}
                  onClick={() => onActiveAppChange(app.id)}
                  className={`scroll-mt-28 bezel-outer transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                    isCurrent ? 'border-[var(--accent)]' : 'opacity-90 hover:opacity-100'
                  }`}
                >
                  <div className="bezel-inner p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={app.icon}
                          alt={`${app.name} icon`}
                          className="h-14 w-14 rounded-2xl object-cover border border-[var(--line-subtle)]"
                        />
                        <div>
                          <span className="font-mono text-xs font-medium text-[var(--accent)]">
                            {app.routineSlot} / {app.category}
                          </span>
                          <h3 className="mt-0.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
                            {app.name}
                          </h3>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-medium rounded-full border border-[var(--line-strong)] bg-[var(--surface-recessed)] px-3.5 py-1.5 text-[var(--ink-primary)]">
                        {app.heroMetric}
                      </span>
                    </div>

                    <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)] max-w-[58ch]">
                      {app.summary}
                    </p>

                    {/* Mobile / tablet inline screen viewer (explicit collapse below lg) */}
                    <div className="mt-6 lg:hidden">
                      <div className="flex items-center gap-3 overflow-x-auto pb-2 snap-x">
                        {app.screens.map((scr, idx) => (
                          <button
                            key={scr.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setScreenForApp(app.id, idx);
                            }}
                            className={`snap-start shrink-0 w-[180px] rounded-[1.6rem] p-1 border ${
                              idx === currentMobileScreenIdx
                                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                                : 'border-[var(--line-subtle)] bg-[var(--surface-recessed)]'
                            }`}
                          >
                            <div className="aspect-[9/19] w-full overflow-hidden rounded-[1.25rem] bg-[#0b0c0f]">
                              <img src={scr.src} alt={scr.alt} loading="lazy" className="h-full w-full object-cover object-top" />
                            </div>
                            <span className="mt-1.5 block text-center text-xs font-medium text-[var(--ink-secondary)]">
                              {scr.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <ul className="mt-6 grid grid-cols-1 gap-3">
                      {app.highlights.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-sm sm:text-base text-[var(--ink-primary)]">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                            <Check size={12} weight="bold" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Direct Store Redirect Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3 pt-6 border-t border-[var(--line-subtle)]">
                      {app.iosUrl ? (
                        <a
                          href={app.iosUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`group inline-flex items-center gap-2.5 rounded-full pl-5 pr-2 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-300 active:scale-[0.98] ${
                            iosPrimary || platform === 'desktop'
                              ? 'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]'
                              : 'border border-[var(--line-strong)] bg-[var(--surface-recessed)] text-[var(--ink-primary)] hover:border-[var(--accent)]'
                          }`}
                        >
                          <AppleLogo size={17} weight="fill" />
                          <span>App Store</span>
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                              iosPrimary || platform === 'desktop' ? 'bg-white/15' : 'bg-[var(--surface-shell)]'
                            }`}
                          >
                            <ArrowUpRight size={14} weight="bold" />
                          </span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-subtle)] bg-[var(--surface-recessed)] px-4 py-2.5 text-sm font-medium text-[var(--ink-secondary)] whitespace-nowrap">
                          <AppleLogo size={16} weight="fill" />
                          <span>iOS Coming Soon</span>
                        </span>
                      )}

                      {app.androidUrl && (
                        <a
                          href={app.androidUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`group inline-flex items-center gap-2.5 rounded-full pl-5 pr-2 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-300 active:scale-[0.98] ${
                            androidPrimary
                              ? 'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]'
                              : 'border border-[var(--line-strong)] bg-[var(--surface-recessed)] text-[var(--ink-primary)] hover:border-[var(--accent)]'
                          }`}
                        >
                          <GooglePlayLogo size={17} weight="fill" />
                          <span>Google Play</span>
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                              androidPrimary ? 'bg-white/15' : 'bg-[var(--surface-shell)]'
                            }`}
                          >
                            <ArrowUpRight size={14} weight="bold" />
                          </span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenQr(app);
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] whitespace-nowrap transition-colors hover:border-[var(--accent)] active:scale-[0.98]"
                      >
                        <QrCode size={16} weight="bold" />
                        <span>Scan QR</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

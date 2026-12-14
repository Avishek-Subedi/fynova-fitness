import { motion, useReducedMotion } from 'motion/react';
import { AppleLogo, GooglePlayLogo } from '@phosphor-icons/react';
import { DEVELOPER_STORE_LINKS, FITNESS_APPS, type FitnessApp } from '../data/apps';

interface EcosystemDockProps {
  onSelectApp: (appId: FitnessApp['id']) => void;
}

const SUITE_METRICS = [
  { value: '5 Live', label: 'Apps on mobile stores' },
  { value: '500+', label: 'Guided exercises across suite' },
  { value: '1 Photo', label: 'AI meal calorie breakdown' },
  { value: 'Offline', label: 'No-gear home workout plans' },
];

export function EcosystemDock({ onSelectApp }: EcosystemDockProps) {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Fynova Fitness app dock and platform reach"
      className="border-y border-[var(--line-subtle)] bg-[var(--surface-elevated)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          {/* Interactive macOS-style app dock: hover magnifies, click jumps directly to that app */}
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-[var(--ink-secondary)]">
              Tap any app in the suite to inspect its live screens
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {FITNESS_APPS.map((app) => (
                <motion.button
                  key={app.id}
                  type="button"
                  onClick={() => onSelectApp(app.id)}
                  whileHover={reduce ? undefined : { y: -6, scale: 1.08 }}
                  whileTap={reduce ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="group flex flex-col items-center gap-2 focus:outline-none"
                >
                  <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-2xl p-[3px] border border-[var(--line-strong)] bg-[var(--surface-page)] shadow-sm transition-colors group-hover:border-[var(--accent)]">
                    <img
                      src={app.icon}
                      alt={app.name}
                      className="h-full w-full rounded-[13px] object-cover"
                    />
                  </div>
                  <span className="text-xs font-medium text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)] whitespace-nowrap">
                    {app.shortName}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Direct Storefront Strip + Verified Metrics */}
          <div className="flex flex-col gap-5 lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={DEVELOPER_STORE_LINKS.appleDeveloper}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface-page)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap transition-colors hover:border-[var(--accent)]"
              >
                <AppleLogo size={16} weight="fill" />
                <span>App Store Developer</span>
              </a>
              <a
                href={DEVELOPER_STORE_LINKS.googlePlayDeveloper}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface-page)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap transition-colors hover:border-[var(--accent)]"
              >
                <GooglePlayLogo size={16} weight="fill" />
                <span>Google Play Developer</span>
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
              {SUITE_METRICS.map((item) => (
                <div key={item.label} className="flex flex-col">
                  <span className="font-display text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
                    {item.value}
                  </span>
                  <span className="mt-0.5 text-xs text-[var(--ink-secondary)]">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { AppleLogo, ArrowUpRight, GooglePlayLogo, QrCode } from '@phosphor-icons/react';
import { DEVELOPER_STORE_LINKS, FITNESS_APPS, type FitnessApp } from '../data/apps';
import type { DevicePlatform } from '../hooks/usePlatform';

interface StoreSwitchboardProps {
  platform: DevicePlatform;
  onOpenQr: (app: FitnessApp) => void;
}

const MARQUEE_DISCIPLINES = [
  'AI Photo Calorie Scan',
  '30-Day Core Challenge',
  'Zero-Gear Home Circuits',
  'Home & Gym Strength Splits',
  'Slim, Tone & Yoga Flow',
  'FormForge Body Diagnostics',
];

export function StoreSwitchboard({ platform, onOpenQr }: StoreSwitchboardProps) {
  return (
    <>
      {/* Single kinetic marquee on the entire page */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[var(--line-subtle)] bg-[var(--surface-elevated)] py-5 select-none"
      >
        <div className="marquee-track flex items-center gap-10">
          {[...MARQUEE_DISCIPLINES, ...MARQUEE_DISCIPLINES].map((phrase, idx) => (
            <span
              key={`${phrase}-${idx}`}
              className="flex items-center gap-10 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-secondary)] whitespace-nowrap"
            >
              <span>{phrase}</span>
              <span className="text-[var(--accent)]">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* Complete OS-Aware Download Hub */}
      <section id="download-hub" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-[var(--ink-primary)]">
              Start your first session in under a minute.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
              Every live Fynova Fitness app links directly to its verified App Store and Google Play listing below.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {FITNESS_APPS.map((app) => {
              const highlightIos = platform === 'ios' && Boolean(app.iosUrl);
              const highlightAndroid = platform === 'android' || (!app.iosUrl && Boolean(app.androidUrl));

              return (
                <div key={app.id} className="bezel-outer">
                  <div className="bezel-inner flex h-full flex-col justify-between p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-1 items-center gap-4">
                        <img
                          src={app.icon}
                          alt={app.name}
                          loading="lazy"
                          className="h-14 w-14 rounded-2xl object-cover border border-[var(--line-subtle)] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-mono text-xs text-[var(--accent)]">{app.category}</div>
                          <h3 className="mt-0.5 font-display text-xl font-semibold text-[var(--ink-primary)] break-words">
                            {app.name}
                          </h3>
                        </div>
                      </div>
                      <span className="font-mono text-xs rounded-full border border-[var(--line-subtle)] bg-[var(--surface-recessed)] px-3 py-1 text-[var(--ink-secondary)] whitespace-nowrap shrink-0">
                        {app.status === 'coming-soon' ? 'Waitlist' : app.heroMetric}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">{app.tagline}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-5 border-t border-[var(--line-subtle)]">
                      {app.status === 'coming-soon' ? (
                        <a
                          href="#formforge"
                          className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] pl-5 pr-2 py-2 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap hover:bg-[var(--accent-hover)]"
                        >
                          <span>Join Early Access</span>
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight size={13} weight="bold" />
                          </span>
                        </a>
                      ) : (
                        <>
                          {app.iosUrl ? (
                            <a
                              href={app.iosUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors active:scale-[0.98] ${
                                highlightIos || platform === 'desktop'
                                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]'
                                  : 'border border-[var(--line-strong)] bg-[var(--surface-page)] text-[var(--ink-primary)] hover:border-[var(--accent)]'
                              }`}
                            >
                              <AppleLogo size={15} weight="fill" />
                              <span>App Store</span>
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-subtle)] bg-[var(--surface-recessed)] px-3.5 py-2.5 text-xs font-medium text-[var(--ink-secondary)] whitespace-nowrap">
                              <AppleLogo size={14} weight="fill" />
                              <span>iOS Soon</span>
                            </span>
                          )}

                          {app.androidUrl && (
                            <a
                              href={app.androidUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors active:scale-[0.98] ${
                                highlightAndroid
                                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]'
                                  : 'border border-[var(--line-strong)] bg-[var(--surface-page)] text-[var(--ink-primary)] hover:border-[var(--accent)]'
                              }`}
                            >
                              <GooglePlayLogo size={15} weight="fill" />
                              <span>Google Play</span>
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => onOpenQr(app)}
                            aria-label={`Open QR code for ${app.shortName}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap hover:border-[var(--accent)]"
                          >
                            <QrCode size={15} weight="bold" />
                            <span>Scan QR</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Official Developer Storefront Banner */}
          <div className="mt-10 bezel-outer">
            <div className="bezel-inner p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  Browse the full Fynova Technologies catalog
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-[var(--ink-secondary)]">
                  Open our official developer storefronts to view every release, update, and user review.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={DEVELOPER_STORE_LINKS.appleDeveloper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--ink-primary)] pl-5 pr-2 py-2 text-sm font-semibold text-[var(--surface-page)] whitespace-nowrap transition-transform hover:opacity-90 active:scale-[0.98]"
                >
                  <AppleLogo size={17} weight="fill" />
                  <span>Apple Developer Page</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface-page)]/15">
                    <ArrowUpRight size={14} weight="bold" />
                  </span>
                </a>
                <a
                  href={DEVELOPER_STORE_LINKS.googlePlayDeveloper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--line-strong)] bg-[var(--surface-page)] pl-5 pr-2 py-2 text-sm font-semibold text-[var(--ink-primary)] whitespace-nowrap transition-colors hover:border-[var(--accent)] active:scale-[0.98]"
                >
                  <GooglePlayLogo size={17} weight="fill" />
                  <span>Google Play Page</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface-shell)]">
                    <ArrowUpRight size={14} weight="bold" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[var(--line-subtle)] bg-[var(--surface-elevated)] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-display text-sm font-bold">
              FF
            </span>
            <div>
              <div className="font-display text-base font-semibold text-[var(--ink-primary)]">
                Fynova Fitness
              </div>
              <div className="text-xs text-[var(--ink-secondary)]">
                Built by {DEVELOPER_STORE_LINKS.companyName}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--ink-secondary)]">
            <a href="#apps" className="hover:text-[var(--ink-primary)] transition-colors">
              Live Apps
            </a>
            <a href="#playground" className="hover:text-[var(--ink-primary)] transition-colors">
              Interactive Demo
            </a>
            <a href="#stack-builder" className="hover:text-[var(--ink-primary)] transition-colors">
              Stack Builder
            </a>
            <a href="#formforge" className="hover:text-[var(--ink-primary)] transition-colors">
              FormForge
            </a>
            <a
              href={DEVELOPER_STORE_LINKS.appleDeveloper}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink-primary)] transition-colors"
            >
              App Store
            </a>
            <a
              href={DEVELOPER_STORE_LINKS.googlePlayDeveloper}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink-primary)] transition-colors"
            >
              Google Play
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

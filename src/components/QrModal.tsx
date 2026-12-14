import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { AppleLogo, ArrowUpRight, GooglePlayLogo, X } from '@phosphor-icons/react';
import { DEVELOPER_STORE_LINKS, type FitnessApp } from '../data/apps';
import { Z_LAYERS } from '../constants/layers';

interface QrModalProps {
  app: FitnessApp | null;
  onClose: () => void;
}

export function QrModal({ app, onClose }: QrModalProps) {
  const reduce = useReducedMotion();
  const [store, setStore] = useState<'ios' | 'android'>('ios');

  useEffect(() => {
    if (!app) return;
    setStore(app.iosUrl ? 'ios' : 'android');
  }, [app]);

  useEffect(() => {
    if (!app) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [app, onClose]);

  const activeUrl =
    app && store === 'ios'
      ? app.iosUrl || DEVELOPER_STORE_LINKS.appleDeveloper
      : app?.androidUrl || DEVELOPER_STORE_LINKS.googlePlayDeveloper;

  const isIosFallback = Boolean(app && store === 'ios' && !app.iosUrl);

  return (
    <AnimatePresence>
      {app && (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 flex items-center justify-center px-4"
          style={{ zIndex: Z_LAYERS.modalBackdrop, backgroundColor: 'rgba(6, 7, 10, 0.72)' }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bezel-outer w-full max-w-md"
            style={{ zIndex: Z_LAYERS.modalDialog }}
          >
            <div className="bezel-inner p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={app.icon}
                    alt={`${app.shortName} app icon`}
                    className="h-12 w-12 rounded-2xl object-cover border border-[var(--line-subtle)]"
                  />
                  <div>
                    <h3 id="qr-modal-title" className="text-lg font-semibold tracking-tight text-[var(--ink-primary)]">
                      {app.shortName}
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)]">Scan with your phone camera</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close QR code dialog"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line-subtle)] text-[var(--ink-secondary)] transition-transform duration-200 hover:text-[var(--ink-primary)] active:scale-95"
                >
                  <X size={18} weight="bold" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2 rounded-full border border-[var(--line-subtle)] bg-[var(--surface-recessed)] p-1">
                <button
                  type="button"
                  onClick={() => setStore('ios')}
                  className={`flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    store === 'ios'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <AppleLogo size={16} weight="fill" />
                  <span>{app.iosUrl ? 'App Store' : 'iOS Storefront'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStore('android')}
                  className={`flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    store === 'android'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <GooglePlayLogo size={16} weight="fill" />
                  <span>Google Play</span>
                </button>
              </div>

              <div className="mt-6 flex flex-col items-center">
                <div className="rounded-3xl bg-[#fafbfc] p-5 shadow-sm border border-[var(--line-subtle)]">
                  <QRCodeSVG value={activeUrl} size={196} bgColor="#fafbfc" fgColor="#0f1115" level="M" />
                </div>
                <p className="mt-4 text-center text-sm text-[var(--ink-secondary)] max-w-xs">
                  {isIosFallback
                    ? '6 Pack Abs is live on Google Play now. This iOS code opens the Fynova App Store developer page.'
                    : `Opens ${app.name} directly on ${store === 'ios' ? 'the Apple App Store' : 'Google Play'}.`}
                </p>
              </div>

              <a
                href={activeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 flex w-full items-center justify-between rounded-full bg-[var(--accent)] pl-6 pr-2 py-2 text-sm font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <span>Open Store Link</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={16} weight="bold" />
                </span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

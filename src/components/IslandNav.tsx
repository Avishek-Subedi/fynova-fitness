import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Moon, Sun } from '@phosphor-icons/react';
import type { ThemeMode } from '../hooks/usePlatform';
import { Z_LAYERS } from '../constants/layers';

interface IslandNavProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Apps', href: '#apps' },
  { label: 'Try Live', href: '#playground' },
  { label: 'Stack Builder', href: '#stack-builder' },
  { label: 'FormForge', href: '#formforge' },
];

export function IslandNav({ theme, onToggleTheme }: IslandNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <>
      <header
        className="fixed top-4 left-0 right-0 px-4 sm:px-6 pointer-events-none"
        style={{ zIndex: Z_LAYERS.floatingNav }}
      >
        <nav
          aria-label="Primary navigation"
          className="island-glass pointer-events-auto mx-auto flex h-16 max-w-5xl items-center justify-between rounded-full pl-4 pr-2 sm:pl-5 sm:pr-2.5"
        >
          <a href="#top" className="flex items-center gap-2.5 shrink-0 focus:outline-none">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-display text-sm font-bold tracking-tight">
              FF
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-[var(--ink-primary)] whitespace-nowrap">
              Fynova Fitness
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--ink-secondary)] whitespace-nowrap transition-colors duration-200 hover:text-[var(--ink-primary)] hover:bg-[var(--surface-shell)]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-subtle)] text-[var(--ink-secondary)] transition-all duration-200 hover:text-[var(--ink-primary)] hover:border-[var(--line-strong)] active:scale-95"
            >
              {theme === 'dark' ? <Sun size={18} weight="regular" /> : <Moon size={18} weight="regular" />}
            </button>

            <a
              href="#download-hub"
              className="group hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] pl-5 pr-1.5 py-1.5 text-sm font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98]"
            >
              <span>Get the Apps</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={15} weight="bold" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="relative flex h-10 w-10 lg:hidden items-center justify-center rounded-full border border-[var(--line-subtle)] text-[var(--ink-primary)] active:scale-95"
            >
              <span
                className={`absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
                }`}
              />
              <span
                className={`absolute h-0.5 w-4 rounded-full bg-current transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 lg:hidden flex flex-col justify-center px-6 island-glass"
            style={{ zIndex: Z_LAYERS.mobileMenuOverlay }}
          >
            <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-3xl font-semibold tracking-tight text-[var(--ink-primary)] py-2 border-b border-[var(--line-subtle)]"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#download-hub"
                onClick={() => setMenuOpen(false)}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 flex items-center justify-between rounded-full bg-[var(--accent)] pl-6 pr-2 py-2.5 text-base font-semibold text-[var(--accent-ink)]"
              >
                <span>Get the Apps</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                  <ArrowUpRight size={18} weight="bold" />
                </span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

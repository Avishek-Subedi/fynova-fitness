import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { type FitnessApp } from './data/apps';
import { usePlatform, useTheme } from './hooks/usePlatform';
import { IslandNav } from './components/IslandNav';
import { HeroSection } from './components/HeroSection';
import { EcosystemDock } from './components/EcosystemDock';
import { StickyAppLab } from './components/StickyAppLab';
import { LivePlayground } from './components/LivePlayground';
import { StackBuilder } from './components/StackBuilder';
import { SuiteBento } from './components/SuiteBento';
import { FormForgeReveal } from './components/FormForgeReveal';
import { StoreSwitchboard } from './components/StoreSwitchboard';
import { QrModal } from './components/QrModal';
import { Z_LAYERS } from './constants/layers';

export function App() {
  const platform = usePlatform();
  const { theme, toggleTheme } = useTheme();
  const [activeAppId, setActiveAppId] = useState<FitnessApp['id']>('foodlens');
  const [qrApp, setQrApp] = useState<FitnessApp | null>(null);

  const handleDockSelect = (appId: FitnessApp['id']) => {
    if (appId === 'formforge') {
      document.getElementById('formforge')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setActiveAppId(appId);
    document.getElementById(`app-${appId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[var(--surface-page)] text-[var(--ink-primary)] selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
        {/* Fixed film-grain surface texture (GPU-safe fixed overlay only) */}
        <div className="grain-overlay" style={{ zIndex: Z_LAYERS.grainOverlay }} aria-hidden="true" />

        <IslandNav theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <HeroSection platform={platform} onOpenQr={setQrApp} />
          <EcosystemDock onSelectApp={handleDockSelect} />
          <StickyAppLab
            activeAppId={activeAppId}
            onActiveAppChange={setActiveAppId}
            platform={platform}
            onOpenQr={setQrApp}
          />
          <LivePlayground onOpenQr={setQrApp} />
          <StackBuilder onOpenQr={setQrApp} />
          <SuiteBento />
          <FormForgeReveal />
          <StoreSwitchboard platform={platform} onOpenQr={setQrApp} />
        </main>

        <QrModal app={qrApp} onClose={() => setQrApp(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;

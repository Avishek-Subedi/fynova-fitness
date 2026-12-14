import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AppleLogo,
  ArrowUpRight,
  Barbell,
  Camera,
  Check,
  Fire,
  GooglePlayLogo,
  QrCode,
  Scan,
  Timer,
} from '@phosphor-icons/react';
import { FITNESS_APPS, MEAL_SCAN_DEMOS, TRAINING_ZONES, type FitnessApp } from '../data/apps';

interface LivePlaygroundProps {
  onOpenQr: (app: FitnessApp) => void;
}

export function LivePlayground({ onOpenQr }: LivePlaygroundProps) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<'scanner' | 'workouts'>('scanner');

  // Scanner state
  const [mealIdx, setMealIdx] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [scanned, setScanned] = useState(true);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(MEAL_SCAN_DEMOS[0].hotspots[0].id);
  const [removedIds, setRemovedIds] = useState<Record<string, boolean>>({});

  // Workout previewer state
  const [zoneId, setZoneId] = useState(TRAINING_ZONES[0].id);
  const [checkedMoves, setCheckedMoves] = useState<Record<string, boolean>>({ 'core-0': true });

  const activeMeal = MEAL_SCAN_DEMOS[mealIdx];
  const foodLensApp = FITNESS_APPS.find((a) => a.id === 'foodlens')!;

  const activeHotspots = activeMeal.hotspots.filter((h) => !removedIds[`${activeMeal.id}-${h.id}`]);
  const liveTotals = activeHotspots.reduce(
    (acc, h) => ({
      kcal: acc.kcal + h.kcal,
      protein: acc.protein + h.protein,
      carbs: acc.carbs + h.carbs,
      fat: acc.fat + h.fat,
    }),
    { kcal: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const selectedHotspot =
    activeMeal.hotspots.find((h) => h.id === selectedHotspotId) || activeMeal.hotspots[0];

  const handleRunScan = (nextIdx?: number) => {
    const targetIdx = typeof nextIdx === 'number' ? nextIdx : mealIdx;
    setMealIdx(targetIdx);
    setRemovedIds({});
    setSelectedHotspotId(MEAL_SCAN_DEMOS[targetIdx].hotspots[0].id);
    if (reduce) {
      setScanned(true);
      return;
    }
    setScanned(false);
    setIsScanning(true);
    window.setTimeout(() => {
      setIsScanning(false);
      setScanned(true);
    }, 850);
  };

  const toggleIngredient = (id: string) => {
    const key = `${activeMeal.id}-${id}`;
    setRemovedIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeZone = TRAINING_ZONES.find((z) => z.id === zoneId) || TRAINING_ZONES[0];
  const matchedApp = FITNESS_APPS.find((a) => a.id === activeZone.appId)!;

  return (
    <section
      id="playground"
      className="border-y border-[var(--line-subtle)] bg-[var(--surface-elevated)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-[var(--ink-primary)]">
            Test the core experience right here.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
            Try an interactive FoodLens AI meal breakdown or preview a live Fynova training circuit before opening the store.
          </p>
        </div>

        {/* Mode switch pills */}
        <div className="mt-8 inline-flex rounded-full border border-[var(--line-strong)] bg-[var(--surface-page)] p-1.5">
          <button
            type="button"
            onClick={() => setMode('scanner')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
              mode === 'scanner'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Camera size={17} weight="bold" />
            <span>AI Meal Scanner</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('workouts')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
              mode === 'workouts'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Barbell size={17} weight="bold" />
            <span>Workout Simulator</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'scanner' ? (
            <motion.div
              key="scanner-mode"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              {/* Left: Interactive Camera Viewfinder Stage */}
              <div className="lg:col-span-7 bezel-outer flex flex-col">
                <div className="bezel-inner flex flex-1 flex-col p-4 sm:p-5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-[#0b0c0f]">
                    <img
                      src={activeMeal.image}
                      alt={activeMeal.title}
                      className="h-full w-full object-cover"
                    />

                    {/* Subtle scanner corner reticle */}
                    <div className="pointer-events-none absolute inset-6 sm:inset-10">
                      <span className="absolute top-0 left-0 h-7 w-7 border-t-2 border-l-2 border-white/85 rounded-tl-xl" />
                      <span className="absolute top-0 right-0 h-7 w-7 border-t-2 border-r-2 border-white/85 rounded-tr-xl" />
                      <span className="absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 border-white/85 rounded-bl-xl" />
                      <span className="absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 border-white/85 rounded-br-xl" />
                    </div>

                    {/* Active scan beam animation */}
                    {isScanning && !reduce && (
                      <motion.div
                        initial={{ y: '0%' }}
                        animate={{ y: '100%' }}
                        transition={{ duration: 0.85, ease: 'easeInOut' }}
                        className="pointer-events-none absolute inset-x-6 top-6 bottom-6"
                      >
                        <div className="h-0.5 w-full bg-[var(--accent)] shadow-[0_0_24px_4px_rgba(234,80,36,0.75)]" />
                      </motion.div>
                    )}

                    {/* Interactive target reticle markers on plate items */}
                    {scanned &&
                      activeMeal.hotspots.map((spot) => {
                        const isRemoved = Boolean(removedIds[`${activeMeal.id}-${spot.id}`]);
                        const isPicked = spot.id === selectedHotspot.id;
                        return (
                          <button
                            key={spot.id}
                            type="button"
                            onClick={() => setSelectedHotspotId(spot.id)}
                            style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                            aria-label={`Inspect ${spot.label}, ${spot.kcal} kilocalories`}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform duration-200 focus:outline-none ${
                              isRemoved
                                ? 'border-white/40 bg-black/50 opacity-50 scale-90'
                                : isPicked
                                  ? 'border-white bg-[var(--accent)] text-white scale-115 shadow-lg'
                                  : 'border-white/90 bg-[#0b0c0f]/80 text-white hover:scale-110'
                            }`}
                          >
                            <span className="font-mono text-[11px] font-semibold">
                              {spot.kcal}
                            </span>
                          </button>
                        );
                      })}
                  </div>

                  {/* Controls outside image frame */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {MEAL_SCAN_DEMOS.map((meal, idx) => (
                        <button
                          key={meal.id}
                          type="button"
                          onClick={() => handleRunScan(idx)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                            idx === mealIdx
                              ? 'bg-[var(--ink-primary)] text-[var(--surface-page)]'
                              : 'bg-[var(--surface-recessed)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          {meal.title}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRunScan(mealIdx)}
                      disabled={isScanning}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-transform hover:bg-[var(--accent-hover)] active:scale-95 disabled:opacity-60"
                    >
                      <Scan size={15} weight="bold" />
                      <span>{isScanning ? 'Scanning...' : 'Re-Run Scan'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Live Nutrition Telemetry Output */}
              <div className="lg:col-span-5 bezel-outer flex flex-col">
                <div className="bezel-inner flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={foodLensApp.icon}
                          alt="FoodLens AI icon"
                          className="h-10 w-10 rounded-xl object-cover"
                        />
                        <div>
                          <div className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                            {activeMeal.title}
                          </div>
                          <div className="text-xs text-[var(--ink-secondary)]">
                            Tap ingredients below to include or exclude
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                        {activeMeal.healthScore}
                      </span>
                    </div>

                    {/* Live Calorie & Macro Totals */}
                    <div className="mt-6 grid grid-cols-4 gap-2.5">
                      <div className="rounded-2xl bg-[var(--surface-recessed)] p-3">
                        <div className="font-mono text-xl font-semibold text-[var(--ink-primary)]">
                          {liveTotals.kcal}
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">Kcal</div>
                      </div>
                      <div className="rounded-2xl bg-[var(--surface-recessed)] p-3">
                        <div className="font-mono text-xl font-semibold text-[var(--ink-primary)]">
                          {liveTotals.protein}g
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">Protein</div>
                      </div>
                      <div className="rounded-2xl bg-[var(--surface-recessed)] p-3">
                        <div className="font-mono text-xl font-semibold text-[var(--ink-primary)]">
                          {liveTotals.carbs}g
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">Carbs</div>
                      </div>
                      <div className="rounded-2xl bg-[var(--surface-recessed)] p-3">
                        <div className="font-mono text-xl font-semibold text-[var(--ink-primary)]">
                          {liveTotals.fat}g
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">Fat</div>
                      </div>
                    </div>

                    {/* Detected Ingredient Checklist */}
                    <div className="mt-6 flex flex-col gap-2">
                      {activeMeal.hotspots.map((spot) => {
                        const excluded = Boolean(removedIds[`${activeMeal.id}-${spot.id}`]);
                        const focused = spot.id === selectedHotspot.id;
                        return (
                          <div
                            key={spot.id}
                            className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-colors ${
                              focused
                                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                                : 'border-[var(--line-subtle)] bg-[var(--surface-page)]'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedHotspotId(spot.id)}
                              className="flex flex-1 flex-col text-left focus:outline-none"
                            >
                              <span
                                className={`text-sm font-semibold ${
                                  excluded ? 'line-through text-[var(--ink-muted)]' : 'text-[var(--ink-primary)]'
                                }`}
                              >
                                {spot.label}
                              </span>
                              <span className="font-mono text-xs text-[var(--ink-secondary)]">
                                {spot.protein}g P, {spot.carbs}g C, {spot.fat}g F
                              </span>
                            </button>

                            <div className="flex items-center gap-3 shrink-0">
                              <span className="font-mono text-sm font-semibold text-[var(--ink-primary)]">
                                {spot.kcal} kcal
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleIngredient(spot.id)}
                                aria-label={`${excluded ? 'Include' : 'Exclude'} ${spot.label}`}
                                className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                                  excluded
                                    ? 'border-[var(--line-strong)] bg-transparent text-transparent'
                                    : 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                                }`}
                              >
                                <Check size={13} weight="bold" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Direct install footer for FoodLens AI */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-5 border-t border-[var(--line-subtle)]">
                    <a
                      href={foodLensApp.iosUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap hover:bg-[var(--accent-hover)]"
                    >
                      <AppleLogo size={15} weight="fill" />
                      <span>App Store</span>
                    </a>
                    <a
                      href={foodLensApp.androidUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap hover:border-[var(--accent)]"
                    >
                      <GooglePlayLogo size={15} weight="fill" />
                      <span>Google Play</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenQr(foodLensApp)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap hover:border-[var(--accent)]"
                    >
                      <QrCode size={15} weight="bold" />
                      <span>QR</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="workouts-mode"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              {/* Left: Target Zone Selector */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                {TRAINING_ZONES.map((zone) => {
                  const active = zone.id === activeZone.id;
                  const zoneApp = FITNESS_APPS.find((a) => a.id === zone.appId)!;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setZoneId(zone.id)}
                      className={`flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--surface-page)] shadow-sm'
                          : 'border-[var(--line-subtle)] bg-[var(--surface-page)]/60 hover:border-[var(--line-strong)]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={zoneApp.icon}
                          alt=""
                          aria-hidden="true"
                          className="h-11 w-11 rounded-xl object-cover border border-[var(--line-subtle)]"
                        />
                        <div>
                          <div className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                            {zone.label}
                          </div>
                          <div className="text-xs text-[var(--ink-secondary)]">
                            {zone.equipment} via {zoneApp.shortName}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-medium text-[var(--ink-secondary)] whitespace-nowrap">
                        {zone.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Interactive Sample Session Queue */}
              <div className="lg:col-span-7 bezel-outer flex flex-col">
                <div className="bezel-inner flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
                          {activeZone.label} Preview
                        </h3>
                        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                          Tap any movement to mark a sample set complete.
                        </p>
                      </div>
                      <div className="flex items-center gap-4 font-mono text-xs text-[var(--ink-secondary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <Timer size={15} weight="bold" className="text-[var(--accent)]" />
                          {activeZone.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Fire size={15} weight="bold" className="text-[var(--accent)]" />
                          {activeZone.burn}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-3">
                      {activeZone.sampleMoves.map((move, idx) => {
                        const key = `${activeZone.id}-${idx}`;
                        const done = Boolean(checkedMoves[key]);
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setCheckedMoves((prev) => ({ ...prev, [key]: !prev[key] }))}
                            className={`flex items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 ${
                              done
                                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                                : 'border-[var(--line-subtle)] bg-[var(--surface-page)] hover:border-[var(--line-strong)]'
                            }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <span
                                className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                                  done
                                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                                    : 'border-[var(--line-strong)]'
                                }`}
                              >
                                {done && <Check size={12} weight="bold" />}
                              </span>
                              <span
                                className={`text-sm sm:text-base font-medium ${
                                  done ? 'line-through text-[var(--ink-secondary)]' : 'text-[var(--ink-primary)]'
                                }`}
                              >
                                {move.name}
                              </span>
                            </div>
                            <span className="font-mono text-xs sm:text-sm font-semibold text-[var(--ink-primary)] whitespace-nowrap">
                              {move.prescription}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Direct matched app launch strip */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--line-subtle)]">
                    <div className="flex items-center gap-3">
                      <img
                        src={matchedApp.icon}
                        alt={matchedApp.shortName}
                        className="h-11 w-11 rounded-xl object-cover border border-[var(--line-subtle)]"
                      />
                      <div>
                        <div className="text-sm font-semibold text-[var(--ink-primary)]">{matchedApp.name}</div>
                        <div className="text-xs text-[var(--ink-secondary)]">{matchedApp.heroMetric}</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {matchedApp.status === 'coming-soon' ? (
                        <a
                          href="#formforge"
                          className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] pl-5 pr-2 py-2 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap hover:bg-[var(--accent-hover)]"
                        >
                          <span>Join Early Access</span>
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                            <ArrowUpRight size={13} weight="bold" />
                          </span>
                        </a>
                      ) : (
                        <>
                          {matchedApp.iosUrl && (
                            <a
                              href={matchedApp.iosUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-ink)] whitespace-nowrap hover:bg-[var(--accent-hover)]"
                            >
                              <AppleLogo size={14} weight="fill" />
                              <span>App Store</span>
                            </a>
                          )}
                          {matchedApp.androidUrl && (
                            <a
                              href={matchedApp.androidUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap hover:border-[var(--accent)]"
                            >
                              <GooglePlayLogo size={14} weight="fill" />
                              <span>Google Play</span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenQr(matchedApp)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] whitespace-nowrap hover:border-[var(--accent)]"
                          >
                            <QrCode size={14} weight="bold" />
                            <span>QR</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

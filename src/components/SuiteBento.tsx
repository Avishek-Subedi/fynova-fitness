import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Barcode, Camera, ListBullets, Tag } from '@phosphor-icons/react';

const MUSCLE_MAP = [
  { group: 'Abs & Core', apps: '6 Pack Abs, Workout at Home, Workout for Men' },
  { group: 'Glutes & Legs', apps: 'Workout for Women, Workout for Men, FormForge' },
  { group: 'Chest & Arms', apps: 'Workout for Men, Workout at Home, FormForge' },
  { group: 'Back & Posture', apps: 'Workout for Women, Workout for Men, FormForge' },
];

export function SuiteBento() {
  const reduce = useReducedMotion();
  const [selectedMuscle, setSelectedMuscle] = useState(0);

  return (
    <section className="border-y border-[var(--line-subtle)] bg-[var(--surface-elevated)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-[var(--ink-primary)]">
            Engineered to remove every excuse from day one.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
            Five interconnected capabilities shared across the Fynova suite so your meals, reps, and streaks never break flow.
          </p>
        </div>

        {/* Exact 5-cell asymmetric bento (7+5, 4+4+4) - zero empty tiles, explicit mobile single-column collapse */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Cell 1: Wide Editorial Home Studio Photography (clean image, caption cleanly below) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 bezel-outer flex flex-col"
          >
            <div className="bezel-inner flex flex-1 flex-col overflow-hidden">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0b0c0f]">
                <img
                  src="/assets/generated/home-training-studio.jpg"
                  alt="Athlete performing a forearm plank in a sunlit concrete loft with only a floor mat"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  Zero-equipment offline readiness
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-[54ch]">
                  Open Workout at Home, 6 Pack Abs, or Slim & Tone in a bedroom, hotel, or park with no internet connection or gym pass required.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Cell 2: FoodLens 4 Capture Modes + Real UI Preview */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 bezel-outer flex flex-col"
          >
            <div className="bezel-inner flex flex-1 flex-col justify-between p-6 sm:p-7 bg-[var(--surface-recessed)]">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  Four ways to log any meal
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                  Switch effortlessly between AI camera scanning, packaged barcodes, nutrition labels, and custom saved recipes.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { icon: Camera, label: 'AI Food Scan' },
                    { icon: Barcode, label: 'Barcode Reader' },
                    { icon: Tag, label: 'Food Labels' },
                    { icon: ListBullets, label: 'Custom Meals' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-2.5 rounded-2xl border border-[var(--line-subtle)] bg-[var(--surface-elevated)] px-3.5 py-3"
                      >
                        <Icon size={18} weight="bold" className="text-[var(--accent)] shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4 rounded-2xl border border-[var(--line-subtle)] bg-[var(--surface-elevated)] p-3.5">
                <img
                  src="/assets/screens/foodlens/macros.png"
                  alt="FoodLens AI macro breakdown screen"
                  loading="lazy"
                  className="h-20 w-12 rounded-xl object-cover object-top border border-[var(--line-subtle)] shrink-0"
                />
                <div className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Tracks calories, protein, carbs, fat, fiber, sugar, sodium, water intake, and weight logs in one clean diary.
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cell 3: 30-Day Progressive Ramps */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 bezel-outer flex flex-col"
          >
            <div className="bezel-inner flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  Built-in 28 and 30-day progressions
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Daily intensity scales automatically with scheduled rest days so beginners build momentum without burnout.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2">
                {[
                  { day: 'Day 01', detail: '10 moves' },
                  { day: 'Day 14', detail: '14 moves' },
                  { day: 'Day 30', detail: 'Peak set' },
                ].map((milestone, i) => (
                  <div
                    key={milestone.day}
                    className={`rounded-2xl p-3 border ${
                      i === 2
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--line-subtle)] bg-[var(--surface-page)]'
                    }`}
                  >
                    <div className="font-mono text-xs font-semibold text-[var(--ink-primary)]">
                      {milestone.day}
                    </div>
                    <div className="mt-1 text-xs text-[var(--ink-secondary)]">{milestone.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Cell 4: Interactive Anatomical Focus Map */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 bezel-outer flex flex-col"
          >
            <div className="bezel-inner flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  Target any muscle group cleanly
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Filter exercises by body region across every training app. Tap a group to see coverage.
                </p>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {MUSCLE_MAP.map((m, i) => (
                    <button
                      key={m.group}
                      type="button"
                      onClick={() => setSelectedMuscle(i)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        i === selectedMuscle
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'bg-[var(--surface-recessed)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {m.group}
                    </button>
                  ))}
                </div>
                <p className="mt-3 rounded-2xl border border-[var(--line-subtle)] bg-[var(--surface-page)] p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                  <span className="font-semibold text-[var(--accent)]">Included in: </span>
                  {MUSCLE_MAP[selectedMuscle].apps}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Cell 5: Editorial Chalked Barbell Photography (clean image, caption below) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 bezel-outer flex flex-col"
          >
            <div className="bezel-inner flex flex-1 flex-col overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0b0c0f]">
                <img
                  src="/assets/gym/barbell-grip.jpg"
                  alt="Chalked hands gripping an iron barbell before a heavy lift"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  From bodyweight to heavy iron
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Start at home today and graduate cleanly into commercial gym lifts without switching publishers.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

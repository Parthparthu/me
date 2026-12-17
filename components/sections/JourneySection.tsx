'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle } from '@phosphor-icons/react';
import { milestones } from '@/data/journey';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { cn } from '@/lib/utils';

const EASE_STUDIO = [0.32, 0.72, 0, 1] as const;

export function JourneySection() {
  const [selectedId, setSelectedId] = useState<string>(milestones[2]?.id ?? milestones[0].id);
  const reduceMotion = useReducedMotion();

  const activeMilestone = milestones.find((m) => m.id === selectedId) ?? milestones[0];

  return (
    <section
      id="journey"
      aria-label="Engineering chronology"
      className="py-24 sm:py-32 px-4 sm:px-8 border-t border-[var(--separator)] bg-[var(--bg-grouped)]"
    >
      <div className="max-w-[1400px] mx-auto w-full">
        {/* Stacked Header with Eyebrow #2 of 3 */}
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
            Chronology
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-[-0.03em] text-[var(--label-primary)]">
            From Early Logic to Systems Engineering
          </h2>
          <p className="text-base text-[var(--label-secondary)] leading-relaxed">
            Five chapters connecting 2019 algorithmic fundamentals and competitive memory athletics to full-stack engineering.
          </p>
        </div>

        {/* Master-Detail Interactive Chapter Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Chapter Selector */}
          <div
            role="tablist"
            aria-label="Timeline chapters"
            className="lg:col-span-5 flex flex-col divide-y divide-[var(--separator)] border-y border-[var(--separator)]"
          >
            {milestones.map((item) => {
              const isSelected = item.id === activeMilestone.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    'group relative w-full text-left py-4 px-4 transition-colors min-h-[64px]',
                    'flex items-center justify-between gap-4',
                    isSelected ? 'bg-[var(--bg-secondary)]' : 'hover:bg-[var(--bg-hover)]'
                  )}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-mono tabular-nums text-[var(--accent)]">
                        {item.year}
                      </span>
                      {item.badge && (
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--bg-grouped)] border border-[var(--separator)] text-[var(--label-tertiary)]">
                          {item.badge.label}
                        </span>
                      )}
                    </div>
                    <div className="text-base font-display font-bold text-[var(--label-primary)] truncate">
                      {item.title}
                    </div>
                  </div>

                  <ArrowRight
                    size={16}
                    className={cn(
                      'shrink-0 transition-transform duration-300',
                      isSelected
                        ? 'text-[var(--accent)] translate-x-0.5'
                        : 'text-[var(--label-quaternary)] group-hover:text-[var(--label-secondary)]'
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Chapter Detail Card */}
          <div className="lg:col-span-7">
            <DoubleBezel outerRadius="xl" innerClassName="p-6 sm:p-8 min-h-[340px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_STUDIO }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--separator)]">
                    <div>
                      <span className="text-xs font-mono tabular-nums text-[var(--accent)]">
                        {activeMilestone.year}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-display font-bold text-[var(--label-primary)] mt-1">
                        {activeMilestone.title}
                      </h3>
                      <p className="text-sm text-[var(--label-secondary)] mt-0.5">
                        {activeMilestone.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[var(--label-secondary)] leading-relaxed">
                    {activeMilestone.description}
                  </p>

                  <div className="space-y-2.5 pt-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-[var(--label-tertiary)]">
                      Key Milestones
                    </div>
                    <ul className="space-y-2">
                      {activeMilestone.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-[var(--label-primary)]"
                        >
                          <CheckCircle
                            size={16}
                            weight="fill"
                            className="text-[var(--success)] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </DoubleBezel>
          </div>
        </div>
      </div>
    </section>
  );
}

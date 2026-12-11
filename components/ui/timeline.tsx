'use client';

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { milestones } from '@/data/journey';
import { MilestoneVisual } from '@/components/visuals/PictorialWidgets';
import { cn } from '@/lib/utils';

/**
 * Horizontal Chronological Visual Track (no scroll-jacking, no stock photos).
 * Driven directly from data/journey.ts with native horizontal scrolling and button controls.
 */
export function Timeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollToCard = (idx: number) => {
    const clamped = Math.max(0, Math.min(milestones.length - 1, idx));
    setActiveIdx(clamped);
    const el = trackRef.current?.querySelectorAll<HTMLElement>('[data-timeline-card]')[clamped];
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <div
      className="w-full rounded-[24px] bg-[var(--bg-secondary)] border border-[var(--separator)] p-5 md:p-7 shadow-[var(--shadow-sm)]"
      role="region"
      aria-label="Horizontal engineering timeline"
    >
      {/* Track header & stepper controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[var(--separator)]">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
            Chronological Track
          </span>
          <h3 className="text-lg font-display font-bold text-[var(--label-primary)]">
            2019 to 2030 Engineering Arc
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToCard(activeIdx - 1)}
            disabled={activeIdx === 0}
            aria-label="Previous milestone"
            className="p-2.5 rounded-[10px] bg-[var(--bg-grouped)] border border-[var(--separator)] text-[var(--label-primary)] hover:border-[var(--accent-border)] disabled:opacity-35 min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <span className="text-xs font-mono text-[var(--label-tertiary)] tabular-nums px-2">
            {activeIdx + 1} / {milestones.length}
          </span>
          <button
            type="button"
            onClick={() => scrollToCard(activeIdx + 1)}
            disabled={activeIdx === milestones.length - 1}
            aria-label="Next milestone"
            className="p-2.5 rounded-[10px] bg-[var(--bg-grouped)] border border-[var(--separator)] text-[var(--label-primary)] hover:border-[var(--accent-border)] disabled:opacity-35 min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Track */}
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto pb-3 snap-x snap-mandatory"
        tabIndex={0}
        aria-label="Scrollable milestone cards"
      >
        {milestones.map((m, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <article
              key={m.id}
              data-timeline-card
              onClick={() => setActiveIdx(idx)}
              className={cn(
                'snap-center shrink-0 w-[85vw] sm:w-[340px] md:w-[370px] rounded-[20px] p-5 border transition-colors cursor-pointer flex flex-col justify-between',
                isSelected
                  ? 'bg-[var(--bg-elevated)] border-[var(--accent-border)]'
                  : 'bg-[var(--bg-grouped)] border-[var(--separator)] hover:border-[var(--separator-strong)]'
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[var(--bg-secondary)] border border-[var(--separator)] text-xs font-mono font-bold text-[var(--accent)]">
                      <Calendar size={12} aria-hidden="true" />
                      <span>{m.year}</span>
                    </span>
                    {m.badge && (
                      <span className="px-2 py-0.5 rounded-[6px] text-[10px] font-mono bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--label-secondary)]">
                        {m.badge.label}
                      </span>
                    )}
                  </div>
                  <MilestoneVisual year={m.year} />
                </div>

                <h4 className="text-base font-display font-bold text-[var(--label-primary)] mb-1">
                  {m.title}
                </h4>
                <p className="text-xs font-mono text-[var(--accent)] mb-2.5">
                  {m.subtitle}
                </p>
                <p className="text-xs text-[var(--label-secondary)] leading-relaxed mb-4">
                  {m.takeaway}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--separator)] space-y-1.5">
                {m.highlights.slice(0, 3).map((h) => (
                  <div key={h} className="flex items-start gap-1.5 text-[11px] text-[var(--label-tertiary)]">
                    <span className="w-1.5 h-1.5 rounded-[2px] bg-[var(--accent)] mt-1.5 shrink-0" aria-hidden="true" />
                    <span className="leading-snug">{h}</span>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default Timeline;

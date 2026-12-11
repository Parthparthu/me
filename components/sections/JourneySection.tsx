/**
 * JourneySection: Chronological visual timeline tracing coding origins,
 * competitive memory honors, systems engineering, and B.Tech CSE (AI/ML).
 */
'use client';

import { useRef, useState } from 'react';
import { Timeline } from '@/components/ui/timeline';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Calendar, ChevronDown, ChevronRight, GitCommitHorizontal, LayoutList } from 'lucide-react';
import { milestones, type Milestone } from '@/data/journey';
import { LiquidGlass } from '@/components/glass/LiquidGlass';
import { MilestoneVisual } from '@/components/visuals/PictorialWidgets';
import { cn } from '@/lib/utils';

const BADGE_TINTS: Record<string, 'cyan' | 'amber' | 'emerald' | 'neutral'> = {
  emerald: 'emerald',
  accent: 'cyan',
  amber: 'amber',
  default: 'neutral',
};

const SPRING = { type: 'spring', stiffness: 280, damping: 28 } as const;

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<'vertical' | 'horizontal'>('vertical');
  const [expandedId, setExpandedId] = useState<string | null>(milestones[2]?.id || null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const jumpToChapter = (id: string) => {
    setExpandedId(id);
    if (viewMode === 'vertical') {
      document.getElementById(`milestone-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="journey"
      className="py-24 px-4 md:px-8 max-w-6xl mx-auto w-full relative scroll-mt-24"
      aria-label="Engineering Journey"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={SPRING}
        className="mb-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="section-label">
              <span aria-hidden="true">#</span>
              Journey
            </span>
            <h2 className="section-title text-[var(--text-primary)] mt-1">
              Chronological Visual Timeline
            </h2>
            <p className="section-subtitle mt-2">
              Five chapters from 2019 logic foundations and WMC 2023 Bronze to modern web systems and B.Tech CSE (AI/ML).
            </p>
          </div>

          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'vertical' ? 'horizontal' : 'vertical')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[var(--radius-sm)] text-xs font-mono font-medium text-[var(--accent)] bg-[var(--accent-subtle)] border border-[var(--accent-border)] hover:bg-[var(--accent)]/20 transition-colors min-h-[44px] self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            {viewMode === 'vertical' ? (
              <>
                <GitCommitHorizontal size={14} aria-hidden="true" />
                <span>Horizontal Track View</span>
              </>
            ) : (
              <>
                <LayoutList size={14} aria-hidden="true" />
                <span>Vertical Timeline View</span>
              </>
            )}
          </button>
        </div>

        {/* 5-Second Visual Chapter Overview Scrubber */}
        <div
          className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-2.5 p-3 rounded-[18px] bg-[var(--bg-secondary)] border border-[var(--separator)] shadow-[var(--shadow-sm)]"
          role="navigation"
          aria-label="Journey chapters quick jump"
        >
          {milestones.map((m, idx) => {
            const isSelected = expandedId === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => jumpToChapter(m.id)}
                className={cn(
                  'p-2.5 rounded-[12px] border text-left transition-colors min-h-[54px] flex flex-col justify-between',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]',
                  isSelected
                    ? 'bg-[var(--accent-subtle)] border-[var(--accent-border)]'
                    : 'bg-[var(--bg-grouped)] border-[var(--separator)] hover:border-[var(--separator-strong)]'
                )}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-mono font-bold text-[var(--accent)] tabular-nums">
                    {m.year}
                  </span>
                  <span className="text-[10px] font-mono text-[var(--label-quaternary)]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[var(--label-primary)] truncate mt-1">
                  {m.badge?.label || m.title}
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {viewMode === 'horizontal' ? (
          <motion.div
            key="horizontal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <Timeline />
          </motion.div>
        ) : (
          <motion.div
            key="vertical"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            ref={containerRef}
            className="relative"
          >
            {/* Timeline spine */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border-subtle)] -translate-x-1/2">
              <motion.div
                className="absolute top-0 w-full bg-[var(--accent-primary)] origin-top"
                style={{ scaleY, height: '100%' }}
              />
            </div>

            <div className="space-y-10 md:space-y-14">
              {milestones.map((milestone: Milestone, index: number) => {
                const isEven = index % 2 === 0;
                const variantKey = milestone.badge?.variant || 'default';
                const tint = BADGE_TINTS[variantKey] || 'neutral';
                const isExpanded = expandedId === milestone.id;

                return (
                  <div
                    key={milestone.id}
                    id={`milestone-${milestone.id}`}
                    className={cn(
                      'relative flex flex-col md:flex-row items-start pl-12 md:pl-0 scroll-mt-28',
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    )}
                  >
                    {/* Timeline node */}
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={SPRING}
                      className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full -translate-x-1/2 mt-3.5 z-10 border border-[var(--border-strong)] bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-subtle)]"
                      aria-hidden="true"
                    />

                    {/* Year Label (Desktop) */}
                    <div
                      className={cn(
                        'hidden md:flex w-1/2 items-center pt-2',
                        isEven ? 'pr-12 justify-end text-right' : 'pl-12 justify-start text-left'
                      )}
                    >
                      <motion.div
                        initial={{ opacity: 0, x: isEven ? 16 : -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={SPRING}
                        className="flex items-center gap-2"
                      >
                        <Calendar size={15} className="text-[var(--text-muted)]" aria-hidden="true" />
                        <span className="text-lg font-bold font-mono tracking-tight text-[var(--text-primary)] tabular-nums">
                          {milestone.year}
                        </span>
                      </motion.div>
                    </div>

                    {/* Milestone Visual Card with Progressive Disclosure */}
                    <div className={cn('w-full md:w-1/2', isEven ? 'md:pl-12' : 'md:pr-12')}>
                      <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -2 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ ...SPRING, delay: 0.05 }}
                      >
                        <LiquidGlass
                          elevation={3}
                          tint={tint}
                          radius={24}
                          className="p-5 md:p-6 relative group"
                        >
                          {/* Top visual row */}
                          <div className="flex items-center justify-between gap-3 mb-3 font-mono">
                            <div className="flex flex-wrap items-center gap-2">
                              {milestone.badge && (
                                <span
                                  className="px-2.5 py-1 text-xs font-semibold rounded-[10px] border"
                                  style={{
                                    backgroundColor: tint === 'amber' ? 'var(--accent-amber-subtle)' : 'var(--accent-primary-subtle)',
                                    borderColor: tint === 'amber' ? 'var(--accent-amber-border)' : 'var(--accent-primary-border)',
                                    color: tint === 'amber' ? 'var(--accent-amber)' : 'var(--accent-primary)',
                                  }}
                                >
                                  {milestone.badge.label}
                                </span>
                              )}
                              <span className="md:hidden text-xs text-[var(--text-muted)] flex items-center gap-1 tabular-nums">
                                <Calendar size={12} aria-hidden="true" />
                                <span>{milestone.year}</span>
                              </span>
                            </div>
                            <MilestoneVisual year={milestone.year} />
                          </div>

                          {/* Title & concise takeaway */}
                          <h3 className="text-lg md:text-xl font-display font-bold text-[var(--label-primary)] mb-1 leading-snug">
                            {milestone.title}
                          </h3>
                          <p className="text-xs font-mono font-medium text-[var(--accent)] mb-2.5">
                            {milestone.subtitle}
                          </p>
                          <p className="text-sm text-[var(--label-secondary)] leading-relaxed mb-4">
                            {milestone.takeaway}
                          </p>

                          {/* Progressive Disclosure Trigger */}
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls={`milestone-details-${milestone.id}`}
                            onClick={() => setExpandedId(isExpanded ? null : milestone.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent)] hover:underline min-h-[44px] px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded"
                          >
                            <span>{isExpanded ? 'Hide Evidence & Highlights' : `Inspect Highlights (${milestone.highlights.length})`}</span>
                            <ChevronDown
                              size={13}
                              className={cn('transition-transform duration-200', isExpanded && 'rotate-180')}
                              aria-hidden="true"
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                id={`milestone-details-${milestone.id}`}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="mt-3 pt-3 border-t border-[var(--separator)] space-y-3">
                                  <p className="text-xs text-[var(--label-secondary)] leading-relaxed">
                                    {milestone.description}
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {milestone.highlights.map((highlight: string, i: number) => (
                                      <div
                                        key={i}
                                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[var(--bg-grouped)] border border-[var(--separator)] text-xs text-[var(--label-secondary)] leading-snug"
                                      >
                                        <ChevronRight size={12} className="text-[var(--accent)] flex-shrink-0" aria-hidden="true" />
                                        <span>{highlight}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </LiquidGlass>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

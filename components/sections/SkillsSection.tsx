'use client';

import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle } from '@phosphor-icons/react';
import { skillCategories } from '@/data/skills';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { cn } from '@/lib/utils';

const STATUS_LABEL = {
  applied: 'Applied in Production',
  active: 'Active Stack',
  learning: 'Undergraduate Track',
} as const;

export function SkillsSection() {
  const [selectedCatId, setSelectedCatId] = useState<string>('all');

  const visibleCategories = useMemo(() => {
    if (selectedCatId === 'all') return skillCategories;
    return skillCategories.filter((c) => c.id === selectedCatId);
  }, [selectedCatId]);

  const flatSkills = useMemo(() => {
    return visibleCategories.flatMap((cat) =>
      cat.skills.map((skill) => ({ ...skill, categoryTitle: cat.title }))
    );
  }, [visibleCategories]);

  return (
    <section
      id="skills"
      aria-label="Technical capabilities and stack"
      className="py-24 sm:py-32 px-4 sm:px-8 border-t border-[var(--separator)]"
    >
      <div className="max-w-[1400px] mx-auto w-full space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-[-0.03em] text-[var(--label-primary)]">
              Verified Technical Stack
            </h2>
            <p className="text-base text-[var(--label-secondary)] leading-relaxed">
              Every language, framework, and persistence layer below maps directly to shipped repositories or active coursework.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-grouped)] border border-[var(--separator)] w-fit max-w-full"
          >
            {[{ id: 'all', title: 'All Stack' }, ...skillCategories].map((tab) => {
              const active = selectedCatId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCatId(tab.id)}
                  className={cn(
                    'relative px-3.5 py-2 rounded-xl text-xs font-medium transition-colors min-h-[40px] whitespace-nowrap',
                    active
                      ? 'text-[#08090B] font-semibold'
                      : 'text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-cat-pill"
                      className="absolute inset-0 rounded-xl bg-[var(--accent-vivid)]"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <DoubleBezel outerRadius="xl" innerClassName="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0">
            {flatSkills.map((skill, idx) => (
              <a
                key={`${skill.name}-${idx}`}
                href={skill.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'group flex items-start justify-between gap-4 p-5 sm:p-6 hover:bg-[var(--bg-hover)] transition-colors border-b border-[var(--separator)]',
                  idx % 2 === 0 ? 'md:border-r md:border-[var(--separator)]' : ''
                )}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-display font-bold text-[var(--label-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {skill.name}
                    </h3>
                    <span className="text-[11px] font-mono text-[var(--label-tertiary)]">
                      {skill.categoryTitle}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--label-secondary)]">{skill.context}</p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--success)]">
                      <CheckCircle size={12} weight="fill" aria-hidden="true" />
                      <span>{STATUS_LABEL[skill.status]}</span>
                    </span>
                    <span className="text-[var(--label-quaternary)]">&middot;</span>
                    <span className="text-[11px] font-mono text-[var(--label-tertiary)] truncate">
                      {skill.verifiedIn.join(', ')}
                    </span>
                  </div>
                </div>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 mt-1 text-[var(--label-quaternary)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </DoubleBezel>
      </div>
    </section>
  );
}

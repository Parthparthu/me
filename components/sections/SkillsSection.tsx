'use client';

import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Terminal,
  Layout,
  Server,
  Database,
  Brain,
  Wrench,
  Layers,
  RotateCcw,
  type LucideIcon,
} from 'lucide-react';
import {
  skillCategories,
  type SkillCategory,
  type Skill,
  type LearningStatus,
  type EcosystemLayer,
} from '@/data/skills';
import { SkillIcon } from '@/components/icons/SkillIcons';
import { LiquidGlass } from '@/components/glass/LiquidGlass';
import { ParallaxCard } from '@/components/parallax';
import {
  SkillsEcosystemVisual,
  SkillDepthMeter,
  SkillStatusBadge,
} from '@/components/visuals/PictorialWidgets';
import { POINTER_REACTIVE_3D } from '@/lib/config';
import { cn } from '@/lib/utils';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  languages: Terminal,
  'frameworks-libraries': Layout,
  'backend-systems': Server,
  'storage-state': Database,
  'academic-learning': Brain,
  'tools-workflow': Wrench,
};

const SPRING = { type: 'spring', stiffness: 320, damping: 30 } as const;

export function SkillsSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [activeStatus, setActiveStatus] = useState<LearningStatus | 'all'>('all');
  const [activeLayer, setActiveLayer] = useState<EcosystemLayer | 'all'>('all');
  const tabsListRef = useRef<HTMLDivElement>(null);

  const allSkills = useMemo(() => skillCategories.flatMap((c) => c.skills), []);

  const filteredCategories = useMemo(() => {
    return skillCategories
      .map((cat) => ({
        ...cat,
        skills: cat.skills.filter((skill) => {
          const matchesStatus = activeStatus === 'all' || skill.status === activeStatus;
          const matchesLayer = activeLayer === 'all' || skill.layer === activeLayer;
          return matchesStatus && matchesLayer;
        }),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [activeStatus, activeLayer]);

  const categoriesWithAll = [
    { id: 'all', title: 'All Skills', subtitle: 'Complete technical ecosystem', icon: 'Layers', skills: [] },
    ...filteredCategories,
  ];

  const effectiveCategoryId =
    activeCategoryId === 'all' || filteredCategories.some((c) => c.id === activeCategoryId)
      ? activeCategoryId
      : 'all';

  const activeCategory =
    effectiveCategoryId === 'all'
      ? null
      : filteredCategories.find((c) => c.id === effectiveCategoryId);

  const hasFilters = activeStatus !== 'all' || activeLayer !== 'all' || effectiveCategoryId !== 'all';

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = -1;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % categoriesWithAll.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + categoriesWithAll.length) % categoriesWithAll.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = categoriesWithAll.length - 1;
    }

    if (nextIndex >= 0) {
      e.preventDefault();
      const nextCategory = categoriesWithAll[nextIndex];
      setActiveCategoryId(nextCategory.id);
      const tabElements = tabsListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      tabElements?.[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="skills"
      className="py-24 px-4 md:px-8 max-w-7xl mx-auto w-full scroll-mt-24"
      aria-label="Technical skills and documentation"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={SPRING}
        className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <span className="section-label">
            <span aria-hidden="true">#</span>
            Skills &amp; Ecosystem
          </span>
          <h2 className="section-title text-[var(--text-primary)] mt-1">
            Interactive Technology Ecosystem
          </h2>
          <p className="section-subtitle mt-2 max-w-2xl">
            Organized by system layer and learning status: shipped project codebases, actively expanding tools, and B.Tech coursework foundations.
          </p>
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setActiveCategoryId('all');
              setActiveStatus('all');
              setActiveLayer('all');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-xs font-mono bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--label-secondary)] hover:text-[var(--label-primary)] min-h-[44px] self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <RotateCcw size={12} aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        )}
      </motion.div>

      {/* Interactive Technology Ecosystem & Learning Status Matrix */}
      <SkillsEcosystemVisual
        skills={allSkills}
        activeStatus={activeStatus}
        onStatusSelect={setActiveStatus}
        activeLayer={activeLayer}
        onLayerSelect={setActiveLayer}
      />

      {/* Category Segmented Control */}
      <div className="mb-10">
        <div
          ref={tabsListRef}
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap sm:inline-flex p-1.5 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--separator)] gap-1 max-w-full overflow-x-auto"
        >
          {categoriesWithAll.map((cat, i) => {
            const isSelected = effectiveCategoryId === cat.id;
            const Icon = cat.id === 'all' ? Layers : CATEGORY_ICONS[cat.id] || Terminal;

            return (
              <button
                key={cat.id}
                role="tab"
                id={`skill-tab-${cat.id}`}
                aria-selected={isSelected}
                aria-controls={`skill-panel-${cat.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveCategoryId(cat.id)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={cn(
                  'relative min-h-[44px] px-3.5 py-2 rounded-[var(--radius-md)] text-xs md:text-sm font-medium transition-colors flex items-center gap-2 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]',
                  isSelected
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                )}
              >
                {isSelected && (
                  <motion.div
                    layoutId="skills-segmented-indicator"
                    className="absolute inset-0 rounded-[var(--radius-md)] bg-[var(--bg-elevated)] border border-[var(--separator-strong)] shadow-sm"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    style={{ zIndex: 0 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon size={15} aria-hidden="true" className={isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'} />
                  <span>{cat.title}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Skills Display Panel */}
      <div
        id={`skill-panel-${effectiveCategoryId}`}
        role="tabpanel"
        aria-labelledby={`skill-tab-${effectiveCategoryId}`}
        tabIndex={0}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-xl"
      >
        <AnimatePresence mode="wait">
          {effectiveCategoryId === 'all' ? (
            <motion.div
              key={`all-${activeStatus}-${activeLayer}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredCategories.map((category, idx) => (
                <ParallaxCard key={category.id} index={idx} className="h-full">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ ...SPRING, delay: idx * 0.05 }}
                    className="h-full"
                  >
                    <SkillCategoryCard category={category} />
                  </motion.div>
                </ParallaxCard>
              ))}
            </motion.div>
          ) : activeCategory ? (
            <motion.div
              key={`${activeCategory.id}-${activeStatus}-${activeLayer}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="p-4 rounded-[var(--radius-md)] bg-[var(--bg-secondary)] border border-[var(--separator)] flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{activeCategory.title}</h3>
                  <p className="text-xs text-[var(--text-muted)] font-mono mt-0.5">{activeCategory.subtitle}</p>
                </div>
                <span className="text-xs font-mono text-[var(--accent)] tabular-nums">
                  {activeCategory.skills.length} items
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeCategory.skills.map((skill) => (
                  <SkillTile key={skill.name} skill={skill} showVerified />
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {filteredCategories.length === 0 && (
          <div className="p-8 rounded-[20px] bg-[var(--bg-secondary)] border border-[var(--separator)] text-center text-sm text-[var(--label-secondary)]">
            No skills match that exact combination of learning status and ecosystem layer.
          </div>
        )}
      </div>
    </section>
  );
}

function SkillCategoryCard({ category }: { category: SkillCategory }) {
  const Icon = CATEGORY_ICONS[category.id] || Terminal;

  return (
    <LiquidGlass
      elevation={2}
      tint="neutral"
      radius={24}
      dynamicLight={POINTER_REACTIVE_3D}
      className="p-5 flex flex-col h-full border border-[var(--separator)]"
    >
      <div className="flex items-center justify-between gap-2.5 pb-3 mb-3 border-b border-[var(--separator)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center bg-[var(--accent-subtle)] border border-[var(--accent-border)] text-[var(--accent)] flex-shrink-0">
            <Icon size={16} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[var(--text-primary)] leading-tight truncate">{category.title}</h3>
            <p className="text-[11px] text-[var(--text-muted)] font-mono truncate">{category.subtitle}</p>
          </div>
        </div>
        <span className="text-[10px] font-mono text-[var(--label-tertiary)] tabular-nums shrink-0">
          {category.skills.length}
        </span>
      </div>

      <div className="flex flex-col gap-2 flex-1">
        {category.skills.map((skill) => (
          <SkillTile key={skill.name} skill={skill} />
        ))}
      </div>
    </LiquidGlass>
  );
}

function SkillTile({ skill, showVerified = false }: { skill: Skill; showVerified?: boolean }) {
  return (
    <a
      href={skill.docUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group relative flex flex-col gap-2 p-3 rounded-[16px] bg-[var(--bg-secondary)] border border-[var(--separator)] hover:border-[var(--accent-border)] hover:bg-[var(--bg-hover)] transition-[border-color,background-color] duration-200 min-h-[44px]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]'
      )}
      aria-label={`${skill.name} (${skill.verifiedIn.join(', ')} - opens official documentation)`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0 pr-1">
          <div className="w-7 h-7 rounded-[10px] bg-[var(--bg-grouped)] border border-[var(--separator)] flex items-center justify-center text-[var(--accent)] flex-shrink-0 group-hover:scale-105 transition-transform">
            <SkillIcon name={skill.name} size={15} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-[var(--text-primary)] font-mono truncate">
              {skill.name}
            </div>
            <div className="text-[11px] text-[var(--text-muted)] font-sans truncate">
              {skill.context}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <SkillStatusBadge status={skill.status} />
          <SkillDepthMeter count={skill.verifiedIn?.length || 1} />
          <ExternalLink
            size={12}
            className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors shrink-0"
            aria-hidden="true"
          />
        </div>
      </div>

      {(showVerified || skill.verifiedIn.length > 0) && (
        <div className="flex flex-wrap gap-1 pt-1 border-t border-[var(--separator)]/70">
          {skill.verifiedIn.slice(0, showVerified ? 4 : 2).map((source) => (
            <span
              key={source}
              className="px-1.5 py-0.5 rounded-[5px] text-[10px] font-mono bg-[var(--bg-grouped)] text-[var(--label-tertiary)]"
            >
              {source}
            </span>
          ))}
          {!showVerified && skill.verifiedIn.length > 2 && (
            <span className="px-1.5 py-0.5 rounded-[5px] text-[10px] font-mono text-[var(--label-quaternary)]">
              +{skill.verifiedIn.length - 2}
            </span>
          )}
        </div>
      )}
    </a>
  );
}

'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EASE_EXPO, SPRING_SNAPPY } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

/* ==========================================================================
   1. HERO PICTORIAL STATS
   Visual sparklines and icons for instant comprehension above the fold
   ========================================================================== */
export function HeroVisualStats() {
  const shouldReduceMotion = useReducedMotion();

  const items = [
    {
      id: 'coding',
      metric: '2019 - Now',
      label: 'Building Systems',
      color: 'var(--accent)',
      svg: (
        <svg viewBox="0 0 64 28" className="w-14 h-7 shrink-0" aria-hidden="true">
          <path
            d="M4 22 C14 20, 18 10, 28 14 C38 18, 44 6, 60 6"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="60" cy="6" r="3" fill="var(--accent)" />
        </svg>
      ),
    },
    {
      id: 'projects',
      metric: '10+ Apps',
      label: 'Shipped & Documented',
      color: 'var(--success)',
      svg: (
        <svg viewBox="0 0 44 28" className="w-11 h-7 shrink-0" aria-hidden="true">
          <rect x="3" y="4" width="16" height="9" rx="3" fill="var(--success)" fillOpacity="0.22" stroke="var(--success)" strokeWidth="1.5" />
          <rect x="23" y="4" width="18" height="9" rx="3" fill="var(--accent)" fillOpacity="0.22" stroke="var(--accent)" strokeWidth="1.5" />
          <rect x="3" y="16" width="24" height="8" rx="3" fill="var(--accent)" fillOpacity="0.16" stroke="var(--accent)" strokeWidth="1.5" />
          <rect x="31" y="16" width="10" height="8" rx="3" fill="var(--success)" fillOpacity="0.3" stroke="var(--success)" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      id: 'wmc',
      metric: 'WMC 2023',
      label: 'Bronze Medalist',
      color: 'var(--accent-amber)',
      svg: (
        <svg viewBox="0 0 44 28" className="w-11 h-7 shrink-0" aria-hidden="true">
          <circle cx="22" cy="15" r="8.5" fill="var(--accent-amber-subtle)" stroke="var(--accent-amber)" strokeWidth="1.8" />
          <path d="M16 4 L20 9 M28 4 L24 9" stroke="var(--accent-amber)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="22" cy="15" r="3" fill="var(--accent-amber)" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl mt-2 pointer-events-auto">
      {items.map((item, idx) => (
        <motion.div
          key={item.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22 + idx * 0.06, ease: EASE_EXPO }}
          whileHover={{ y: -2 }}
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-[20px] bg-[var(--bg-secondary)]/90 border border-[var(--separator)] shadow-[var(--shadow-sm)]"
        >
          <div className="text-left min-w-0">
            <div className="text-sm font-bold font-mono text-[var(--label-primary)] tabular-nums truncate">
              {item.metric}
            </div>
            <div className="text-[11px] text-[var(--label-tertiary)] truncate">
              {item.label}
            </div>
          </div>
          {item.svg}
        </motion.div>
      ))}
    </div>
  );
}

/* ==========================================================================
   2. ARCHITECTURE FLOW STRIP (SelectedWork cards)
   Visualizes "UI → Engine → Storage" as connected visual nodes
   ========================================================================== */
export function ArchitectureFlowStrip({
  architecture,
  accent = 'var(--accent)',
}: {
  architecture: string;
  accent?: string;
}) {
  const steps = architecture
    .split(/→|↔|->/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);

  if (steps.length === 0) return null;

  return (
    <div
      className="flex flex-wrap items-center gap-1.5 mb-5 p-2.5 rounded-[16px] bg-[var(--bg-grouped)] border border-[var(--separator)]"
      aria-label="System data flow"
    >
      {steps.map((step, i) => (
        <React.Fragment key={step + i}>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[var(--bg-secondary)] border border-[var(--separator)] text-[11px] font-mono text-[var(--label-primary)]">
            <span
              className="w-1.5 h-1.5 rounded-[4px] shrink-0"
              style={{ backgroundColor: accent }}
              aria-hidden="true"
            />
            <span className="truncate max-w-[160px]">{step}</span>
          </span>
          {i < steps.length - 1 && (
            <ArrowRight
              size={12}
              className="text-[var(--label-quaternary)] shrink-0"
              aria-hidden="true"
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/* ==========================================================================
   3. ABOUT CAPABILITY RADAR + MEMORY-TO-SYSTEMS DIAGRAM
   ========================================================================== */
export function CapabilityRadarVisual() {
  const shouldReduceMotion = useReducedMotion();

  const axes = [
    { label: 'Full-Stack Web', x: 160, y: 26, lx: 160, ly: 14, anchor: 'middle' as const },
    { label: '3D & WebGL', x: 264, y: 120, lx: 274, ly: 124, anchor: 'start' as const },
    { label: 'Data Systems', x: 160, y: 214, lx: 160, ly: 232, anchor: 'middle' as const },
    { label: 'Memory & Logic', x: 56, y: 120, lx: 46, ly: 124, anchor: 'end' as const },
  ];

  // Polygon points representing capability depth
  const shapePoints = '160,38 242,120 160,198 68,120';

  return (
    <div className="p-6 rounded-[26px] bg-[var(--bg-secondary)] border border-[var(--separator)] shadow-[var(--shadow-sm)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
            Visual Profile
          </span>
          <h3 className="text-base font-display font-bold text-[var(--label-primary)]">
            Engineering Focus Map
          </h3>
        </div>
        <span className="px-2.5 py-1 rounded-[10px] text-[10px] font-mono bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent-border)]">
          4 Core Pillars
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Diamond Radar */}
        <div className="md:col-span-7 flex justify-center">
          <svg
            viewBox="0 0 360 245"
            className="w-full max-w-[340px] h-auto"
            role="img"
            aria-label="Engineering capability radar across Full-Stack Web, 3D and WebGL, Data Systems, and Memory and Logic"
          >
            {/* Concentric curved rings */}
            {[32, 62, 92].map((r) => (
              <circle
                key={r}
                cx="160"
                cy="120"
                r={r}
                fill="none"
                stroke="var(--separator)"
                strokeDasharray={r === 62 ? '4 4' : undefined}
              />
            ))}

            {/* Axis lines */}
            <line x1="160" y1="28" x2="160" y2="212" stroke="var(--separator)" />
            <line x1="68" y1="120" x2="252" y2="120" stroke="var(--separator)" />

            {/* Filled capability polygon */}
            <motion.polygon
              points={shapePoints}
              fill="var(--accent)"
              fillOpacity="0.16"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinejoin="round"
              initial={shouldReduceMotion ? false : { scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: EASE_EXPO }}
              style={{ transformOrigin: '160px 120px' }}
            />

            {/* Vertex nodes & labels */}
            {axes.map((ax) => (
              <g key={ax.label}>
                <circle cx={ax.x} cy={ax.y} r="4" fill="var(--accent)" />
                <text
                  x={ax.lx}
                  y={ax.ly}
                  textAnchor={ax.anchor}
                  fill="var(--label-secondary)"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                  fontWeight="600"
                >
                  {ax.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Visual Mental-Athletics to Code Flow */}
        <div className="md:col-span-5 flex flex-col gap-2.5">
          {[
            { step: '01', title: 'Spatial Loci', desc: 'Visual mental indexing', color: 'var(--accent-amber)' },
            { step: '02', title: 'Schema Design', desc: 'Structured data models', color: 'var(--accent)' },
            { step: '03', title: 'Fast Debugging', desc: 'Rapid root-cause recall', color: 'var(--success)' },
          ].map((node, i) => (
            <div
              key={node.step}
              className="flex items-center gap-3 p-3 rounded-[16px] bg-[var(--bg-grouped)] border border-[var(--separator)]"
            >
              <span
                className="w-7 h-7 rounded-[10px] flex items-center justify-center text-[11px] font-mono font-bold shrink-0"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  color: node.color,
                  border: '1px solid var(--separator-strong)',
                }}
              >
                {node.step}
              </span>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--label-primary)]">{node.title}</div>
                <div className="text-[11px] text-[var(--label-tertiary)] truncate">{node.desc}</div>
              </div>
              {i < 2 && <span className="sr-only">leads to</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. FOCUS CARD MINI PICTORIAL GLYPHS
   ========================================================================== */
export function FocusVisualGlyph({ index }: { index: number }) {
  if (index === 0) {
    // Web & Full-Stack curved browser wireframe
    return (
      <svg viewBox="0 0 80 34" className="w-20 h-8 opacity-85" aria-hidden="true">
        <rect x="2" y="2" width="76" height="30" rx="8" fill="var(--bg-grouped)" stroke="var(--accent-border)" strokeWidth="1.2" />
        <rect x="8" y="8" width="24" height="18" rx="4" fill="var(--accent-subtle)" />
        <rect x="37" y="9" width="34" height="5" rx="2.5" fill="var(--accent)" fillOpacity="0.6" />
        <rect x="37" y="18" width="24" height="5" rx="2.5" fill="var(--separator-strong)" />
      </svg>
    );
  }
  if (index === 1) {
    // Interactive 3D orbital curve
    return (
      <svg viewBox="0 0 80 34" className="w-20 h-8 opacity-85" aria-hidden="true">
        <ellipse cx="40" cy="17" rx="30" ry="10" fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeOpacity="0.6" />
        <ellipse cx="40" cy="17" rx="18" ry="13" fill="none" stroke="var(--accent)" strokeWidth="1.3" transform="rotate(-18 40 17)" />
        <circle cx="40" cy="17" r="4.5" fill="var(--accent)" />
        <circle cx="67" cy="14" r="2.5" fill="var(--accent)" />
      </svg>
    );
  }
  if (index === 2) {
    // Financial Data smooth trend curve
    return (
      <svg viewBox="0 0 80 34" className="w-20 h-8 opacity-85" aria-hidden="true">
        <path d="M6 27 C18 26, 22 15, 34 18 C46 21, 52 9, 74 7" fill="none" stroke="var(--accent-amber)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="34" cy="18" r="2.5" fill="var(--accent-amber)" />
        <circle cx="74" cy="7" r="3" fill="var(--accent-amber)" />
      </svg>
    );
  }
  // Systematic Problem Solving connected graph
  return (
    <svg viewBox="0 0 80 34" className="w-20 h-8 opacity-85" aria-hidden="true">
      <path d="M12 24 Q28 6 44 18 T70 10" fill="none" stroke="var(--accent-amber)" strokeWidth="1.6" strokeDasharray="3 3" />
      <circle cx="12" cy="24" r="3.5" fill="var(--accent-amber)" />
      <circle cx="44" cy="18" r="3.5" fill="var(--accent-amber)" />
      <circle cx="70" cy="10" r="3.5" fill="var(--accent-amber)" />
    </svg>
  );
}

/* ==========================================================================
   5. SKILLS STACK DISTRIBUTION VISUAL + TILE DEPTH METER
   ========================================================================== */
export function SkillsDistributionVisual({
  categories,
  activeId,
  onSelect,
}: {
  categories: { id: string; title: string; count: number }[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const total = categories.reduce((acc, c) => acc + c.count, 0) || 1;
  const palette = ['#22D3EE', '#0EA5E9', '#10B981', '#F59E0B', '#38BDF8', '#64748B'];

  return (
    <div className="mb-8 p-5 rounded-[24px] bg-[var(--bg-secondary)] border border-[var(--separator)] shadow-[var(--shadow-sm)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--label-secondary)]">
          Stack Composition ({total} Verified Technologies)
        </span>
        <span className="text-[11px] font-mono text-[var(--label-tertiary)]">
          Click a segment to filter
        </span>
      </div>

      {/* Curved proportional stacked bar */}
      <div className="flex h-3.5 w-full rounded-[12px] overflow-hidden bg-[var(--bg-grouped)] gap-0.5 p-0.5 border border-[var(--separator)] mb-4">
        {categories.map((cat, idx) => {
          const pct = (cat.count / total) * 100;
          const isSelected = activeId === cat.id || activeId === 'all';
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelect(activeId === cat.id ? 'all' : cat.id)}
              title={`${cat.title}: ${cat.count} skills`}
              aria-label={`Filter by ${cat.title} (${cat.count} skills)`}
              style={{
                width: `${pct}%`,
                backgroundColor: palette[idx % palette.length],
                opacity: isSelected ? 0.92 : 0.3,
              }}
              className="h-full rounded-[6px] transition-opacity duration-200 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            />
          );
        })}
      </div>

      {/* Interactive visual legend */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat, idx) => {
          const isActive = activeId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelect(isActive ? 'all' : cat.id)}
              className={cn(
                'inline-flex items-center gap-2 px-3 py-1.5 rounded-[12px] text-xs font-mono border transition-colors min-h-[34px]',
                isActive
                  ? 'bg-[var(--accent-subtle)] border-[var(--accent-border)] text-[var(--label-primary)] font-semibold'
                  : 'bg-[var(--bg-grouped)] border-[var(--separator)] text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
              )}
            >
              <span
                className="w-2.5 h-2.5 rounded-[4px] shrink-0"
                style={{ backgroundColor: palette[idx % palette.length] }}
                aria-hidden="true"
              />
              <span>{cat.title}</span>
              <span className="text-[10px] text-[var(--label-tertiary)] tabular-nums">
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SkillDepthMeter({ count }: { count: number }) {
  const filled = Math.min(Math.max(count, 1), 4);
  return (
    <div
      className="flex items-center gap-0.5 shrink-0"
      aria-label={`Verified in ${count} project${count === 1 ? '' : 's'}`}
      title={`Verified in ${count} project${count === 1 ? '' : 's'}`}
    >
      {[1, 2, 3, 4].map((level) => (
        <span
          key={level}
          className={cn(
            'w-1.5 rounded-[2px] transition-colors',
            level === 1 ? 'h-2' : level === 2 ? 'h-2.5' : level === 3 ? 'h-3' : 'h-3.5',
            level <= filled ? 'bg-[var(--accent)]' : 'bg-[var(--separator-strong)]'
          )}
        />
      ))}
    </div>
  );
}

/* ==========================================================================
   6. JOURNEY MILESTONE MINI PICTORIAL SCENE
   ========================================================================== */
export function MilestoneVisual({ year }: { year: string }) {
  const y = Number(year);
  if (y <= 2019) {
    return (
      <svg viewBox="0 0 48 32" className="w-12 h-8 shrink-0" aria-hidden="true">
        <rect x="4" y="6" width="16" height="8" rx="4" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
        <rect x="14" y="18" width="20" height="8" rx="4" fill="var(--success-subtle)" stroke="var(--success)" strokeWidth="1.4" />
        <path d="M20 10 H36 V22 H34" fill="none" stroke="var(--label-tertiary)" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (y === 2020) {
    return (
      <svg viewBox="0 0 48 32" className="w-12 h-8 shrink-0" aria-hidden="true">
        <circle cx="15" cy="18" r="7" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
        <path d="M22 18 Q32 6 42 16" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="42" cy="16" r="3" fill="var(--accent)" />
      </svg>
    );
  }
  if (y === 2021) {
    return (
      <svg viewBox="0 0 48 32" className="w-12 h-8 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="40" height="24" rx="7" fill="var(--bg-grouped)" stroke="var(--separator-strong)" strokeWidth="1.3" />
        <path d="M12 13 L18 17 L12 21" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="22" y1="21" x2="32" y2="21" stroke="var(--success)" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (y === 2023) {
    return (
      <svg viewBox="0 0 48 32" className="w-12 h-8 shrink-0" aria-hidden="true">
        <circle cx="24" cy="17" r="9" fill="var(--accent-amber-subtle)" stroke="var(--accent-amber)" strokeWidth="1.6" />
        <path d="M18 4 L22 9 M30 4 L26 9" stroke="var(--accent-amber)" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="24" cy="17" r="3.5" fill="var(--accent-amber)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 32" className="w-12 h-8 shrink-0" aria-hidden="true">
      <ellipse cx="24" cy="16" rx="16" ry="7" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
      <ellipse cx="24" cy="16" rx="10" ry="12" fill="none" stroke="var(--accent)" strokeWidth="1.4" transform="rotate(-24 24 16)" />
      <circle cx="24" cy="16" r="3.5" fill="var(--accent)" />
    </svg>
  );
}

/* ==========================================================================
   7. CURRENTLY BUILDING MINI SCHEMATIC + STAGE PROGRESS
   ========================================================================== */
export function BuildingSchematic({ id, progress }: { id: string; progress: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mb-4 p-3 rounded-[16px] bg-[var(--bg-grouped)] border border-[var(--separator)]">
      <div className="flex items-center justify-between text-[10px] font-mono text-[var(--label-tertiary)] mb-2">
        <span>{id === 'oweo' ? 'IndexedDB <-> Cloud Sync' : id === 'codeclash' ? 'Monaco <-> Sandbox WS' : 'Next 16 + Tailwind 4 + R3F'}</span>
        <span className="text-[var(--accent)] font-semibold tabular-nums">{progress}%</span>
      </div>
      <div className="h-2 w-full rounded-[8px] bg-[var(--bg-secondary)] overflow-hidden">
        <motion.div
          initial={shouldReduceMotion ? { width: `${progress}%` } : { width: 0 }}
          whileInView={{ width: `${progress}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={SPRING_SNAPPY}
          className="h-full rounded-[8px]"
          style={{ background: 'var(--gradient-brand)' }}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
   8. GITHUB LANGUAGE MIX BAR
   ========================================================================== */
export function GitHubLanguageBar({
  repos,
  langColors,
}: {
  repos: { language?: string | null }[];
  langColors: Record<string, string>;
}) {
  const counts = new Map<string, number>();
  repos.forEach((r) => {
    const lang = r.language || 'TypeScript';
    counts.set(lang, (counts.get(lang) || 0) + 1);
  });

  const entries = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const total = repos.length || 1;

  if (entries.length === 0) return null;

  return (
    <div className="mb-8 p-5 rounded-[22px] bg-[var(--bg-secondary)] border border-[var(--separator)] shadow-[var(--shadow-sm)]">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--label-secondary)]">
          Recent Repository Language Mix
        </span>
        <span className="text-[11px] font-mono text-[var(--label-tertiary)] tabular-nums">
          {total} Active Repos
        </span>
      </div>

      <div className="flex h-3 w-full rounded-[10px] overflow-hidden bg-[var(--bg-grouped)] gap-0.5 p-0.5 mb-3">
        {entries.map(([lang, count]) => (
          <div
            key={lang}
            style={{
              width: `${(count / total) * 100}%`,
              backgroundColor: langColors[lang] || 'var(--accent)',
            }}
            className="h-full rounded-[6px]"
            title={`${lang}: ${Math.round((count / total) * 100)}%`}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        {entries.map(([lang, count]) => (
          <div key={lang} className="flex items-center gap-2 text-xs font-mono text-[var(--label-secondary)]">
            <span
              className="w-2.5 h-2.5 rounded-[4px]"
              style={{ backgroundColor: langColors[lang] || 'var(--accent)' }}
              aria-hidden="true"
            />
            <span>{lang}</span>
            <span className="text-[var(--label-tertiary)] tabular-nums">
              {Math.round((count / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

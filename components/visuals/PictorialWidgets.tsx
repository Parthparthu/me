'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  GraduationCap,
  MapPin,
  CheckCircle2,
  Hammer,
  BookOpen,
  Compass,
  Layers,
  Cpu,
  Database,
  Wrench,
  Monitor,
} from 'lucide-react';
import { EASE_EXPO } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';
import type { LearningStatus, EcosystemLayer } from '@/data/skills';

/* ==========================================================================
   1. HERO PICTORIAL HIGHLIGHTS
   Instant visual comprehension above the fold: timeline, systems, WMC + degree
   ========================================================================== */
export function HeroVisualStats() {
  const shouldReduceMotion = useReducedMotion();

  const items = [
    {
      id: 'coding',
      metric: '2019 - Now',
      label: '7 Years Coding Path',
      detail: 'PWAs, APIs & Desktop Apps',
      svg: (
        <svg viewBox="0 0 64 30" className="w-14 h-7 shrink-0" aria-hidden="true">
          <path
            d="M4 24 C14 22, 18 12, 28 15 C38 18, 44 6, 60 6"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="4" cy="24" r="2.2" fill="var(--label-tertiary)" />
          <circle cx="28" cy="15" r="2.4" fill="var(--accent)" fillOpacity="0.65" />
          <circle cx="60" cy="6" r="3" fill="var(--accent)" />
        </svg>
      ),
    },
    {
      id: 'projects',
      metric: '10 Systems',
      label: 'Documented Case Studies',
      detail: 'Web, Data & Python Tools',
      svg: (
        <svg viewBox="0 0 46 30" className="w-11 h-7 shrink-0" aria-hidden="true">
          <rect x="3" y="4" width="17" height="10" rx="3" fill="var(--success)" fillOpacity="0.2" stroke="var(--success)" strokeWidth="1.4" />
          <rect x="24" y="4" width="19" height="10" rx="3" fill="var(--accent)" fillOpacity="0.2" stroke="var(--accent)" strokeWidth="1.4" />
          <rect x="3" y="17" width="25" height="9" rx="3" fill="var(--accent)" fillOpacity="0.14" stroke="var(--accent)" strokeWidth="1.4" />
          <rect x="32" y="17" width="11" height="9" rx="3" fill="var(--success)" fillOpacity="0.28" stroke="var(--success)" strokeWidth="1.4" />
        </svg>
      ),
    },
    {
      id: 'wmc',
      metric: 'WMC 2023',
      label: 'Bronze Medalist',
      detail: 'GL Bajaj CSE (AI/ML) ’30',
      svg: (
        <svg viewBox="0 0 46 30" className="w-11 h-7 shrink-0" aria-hidden="true">
          <circle cx="23" cy="16" r="8.5" fill="var(--accent-amber-subtle)" stroke="var(--accent-amber)" strokeWidth="1.7" />
          <path d="M17 4 L21 9.5 M29 4 L25 9.5" stroke="var(--accent-amber)" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="23" cy="16" r="3" fill="var(--accent-amber)" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl mt-1 pointer-events-auto">
      {items.map((item, idx) => (
        <motion.div
          key={item.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 + idx * 0.06, ease: EASE_EXPO }}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-[18px] bg-[var(--bg-secondary)]/95 border border-[var(--separator)] shadow-[var(--shadow-sm)]"
        >
          <div className="text-left min-w-0">
            <div className="text-sm font-bold font-mono text-[var(--label-primary)] tabular-nums truncate">
              {item.metric}
            </div>
            <div className="text-[11px] font-medium text-[var(--label-secondary)] truncate">
              {item.label}
            </div>
            <div className="text-[10px] font-mono text-[var(--label-tertiary)] truncate">
              {item.detail}
            </div>
          </div>
          {item.svg}
        </motion.div>
      ))}
    </div>
  );
}

/* ==========================================================================
   2. ARCHITECTURE FLOW STRIP (backward-compatible helper)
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
   3. ILLUSTRATED PERSONAL PROFILE & EDUCATION ROADMAP (AboutSection)
   ========================================================================== */
export function ProfileIllustrationCard({
  institution,
  location,
  degree,
  field,
  period,
  year,
}: {
  institution: string;
  location: string;
  degree: string;
  field: string;
  period: string;
  year: string;
}) {
  const [selectedStage, setSelectedStage] = useState(0);

  const degreeStages = [
    {
      code: 'Y1',
      period: '2026 - 2027',
      title: 'Year 1 (Current)',
      status: 'In Progress',
      focus: 'C programming, discrete math, DSA practice in Python, and independent web systems.',
      note: 'No semester exams conducted yet',
    },
    {
      code: 'Y2',
      period: '2027 - 2028',
      title: 'Year 2',
      status: 'Upcoming',
      focus: 'Data structures, operating systems, DBMS, and core ML mathematical foundations.',
      note: 'Planned curriculum track',
    },
    {
      code: 'Y3',
      period: '2028 - 2029',
      title: 'Year 3',
      status: 'Upcoming',
      focus: 'Applied AI/ML systems, distributed backend engineering, and industry internships.',
      note: 'Planned curriculum track',
    },
    {
      code: 'Y4',
      period: '2029 - 2030',
      title: 'Year 4',
      status: 'Graduation 2030',
      focus: 'Capstone engineering research, production systems, and full-time readiness.',
      note: 'Expected completion 2030',
    },
  ];

  const active = degreeStages[selectedStage];

  return (
    <div className="p-6 rounded-[24px] bg-[var(--bg-secondary)] border border-[var(--separator)] shadow-[var(--shadow-sm)] space-y-5">
      {/* Illustrated Identity Blueprint Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--separator)]">
        <div className="flex items-center gap-4">
          {/* Geometric Engineer Portrait Emblem */}
          <div className="w-16 h-16 rounded-[18px] bg-[var(--bg-grouped)] border border-[var(--accent-border)] flex items-center justify-center shrink-0">
            <svg viewBox="0 0 64 64" className="w-14 h-14" role="img" aria-label="Illustrated engineer monogram and neural grid">
              <rect x="6" y="6" width="52" height="52" rx="14" fill="var(--accent-subtle)" stroke="var(--accent-border)" strokeWidth="1.2" />
              <path d="M16 44 L24 22 L32 34 L40 20 L48 44" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="24" cy="22" r="2.5" fill="var(--accent)" />
              <circle cx="32" cy="34" r="2.5" fill="var(--success)" />
              <circle cx="40" cy="20" r="2.5" fill="var(--accent-amber)" />
              <line x1="16" y1="48" x2="48" y2="48" stroke="var(--separator-strong)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[var(--accent)]">
                Engineer Profile
              </span>
              <span className="px-2 py-0.5 rounded-[6px] text-[10px] font-mono bg-[var(--success-subtle)] text-[var(--success)] border border-[var(--success-border)]">
                Open to Internships
              </span>
            </div>
            <h3 className="text-lg font-display font-bold text-[var(--label-primary)] leading-tight">
              Pradyumna Singh
            </h3>
            <p className="text-xs text-[var(--label-secondary)] flex items-center gap-1.5 mt-1">
              <MapPin size={12} className="text-[var(--accent)] shrink-0" aria-hidden="true" />
              <span className="truncate">{location}</span>
            </p>
          </div>
        </div>

        {/* 3 visual identity chips */}
        <div className="grid grid-cols-3 sm:flex gap-2 shrink-0">
          {[
            { k: 'Started', v: '2019' },
            { k: 'WMC ’23', v: 'Bronze' },
            { k: 'B.Tech', v: '2030' },
          ].map((stat) => (
            <div
              key={stat.k}
              className="px-3 py-2 rounded-[12px] bg-[var(--bg-grouped)] border border-[var(--separator)] text-center"
            >
              <div className="text-[10px] font-mono text-[var(--label-tertiary)]">{stat.k}</div>
              <div className="text-xs font-mono font-bold text-[var(--label-primary)] tabular-nums">{stat.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 4-Year Education Roadmap */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <GraduationCap size={16} className="text-[var(--accent)]" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-bold text-[var(--label-primary)] leading-tight">
                {degree} in {field}
              </h4>
              <p className="text-[11px] font-mono text-[var(--label-tertiary)]">
                {institution} &middot; {period} ({year})
              </p>
            </div>
          </div>
        </div>

        {/* Visual 4-year stepper */}
        <div className="grid grid-cols-4 gap-2 mb-3" role="group" aria-label="Undergraduate degree progression">
          {degreeStages.map((stage, idx) => {
            const isSelected = selectedStage === idx;
            const isCurrent = idx === 0;
            return (
              <button
                key={stage.code}
                type="button"
                onClick={() => setSelectedStage(idx)}
                aria-pressed={isSelected}
                className={cn(
                  'relative p-2.5 rounded-[12px] border text-left transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]',
                  isSelected
                    ? 'bg-[var(--accent-subtle)] border-[var(--accent-border)]'
                    : 'bg-[var(--bg-grouped)] border-[var(--separator)] hover:border-[var(--separator-strong)]'
                )}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={cn(
                      'text-xs font-mono font-bold',
                      isSelected ? 'text-[var(--accent)]' : 'text-[var(--label-primary)]'
                    )}
                  >
                    {stage.code}
                  </span>
                  {isCurrent && (
                    <span className="w-2 h-2 rounded-full bg-[var(--success)]" title="Current Year" />
                  )}
                </div>
                <div className="text-[10px] font-mono text-[var(--label-tertiary)] truncate mt-0.5">
                  {stage.period.split(' ')[0]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Year Detail */}
        <div className="p-3.5 rounded-[14px] bg-[var(--bg-grouped)] border border-[var(--separator)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-bold text-[var(--label-primary)]">{active.title}</span>
              <span className="px-2 py-0.5 rounded-[6px] text-[10px] font-mono bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--accent)]">
                {active.status}
              </span>
            </div>
            <p className="text-xs text-[var(--label-secondary)] leading-relaxed">{active.focus}</p>
          </div>
          <span className="text-[10px] font-mono text-[var(--label-tertiary)] shrink-0">
            {active.note}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. INTERACTIVE CAPABILITY RADAR + MEMORY-TO-SYSTEMS BRIDGE (AboutSection)
   ========================================================================== */
export function CapabilityRadarVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [activePillar, setActivePillar] = useState(0);

  const axes = [
    {
      label: 'Full-Stack Web',
      x: 160,
      y: 26,
      lx: 160,
      ly: 14,
      anchor: 'middle' as const,
      summary: 'Offline-first PWAs & Next.js apps with IndexedDB, Zustand, and accessible UI.',
      evidence: 'Numora, Oweo, AURA',
    },
    {
      label: '3D & WebGL',
      x: 264,
      y: 120,
      lx: 274,
      ly: 124,
      anchor: 'start' as const,
      summary: 'Interactive Three.js & R3F spatial canvases with graceful static fallbacks.',
      evidence: 'Numora 3D, BreakoutScanner, Portfolio',
    },
    {
      label: 'Data Systems',
      x: 160,
      y: 214,
      lx: 160,
      ly: 232,
      anchor: 'middle' as const,
      summary: 'FastAPI services, SEC EDGAR XML parsing, WebSockets, and SQLite schemas.',
      evidence: 'InsiderTracker, StockScreener, BilingSystem',
    },
    {
      label: 'Memory & Logic',
      x: 56,
      y: 120,
      lx: 46,
      ly: 124,
      anchor: 'end' as const,
      summary: 'WMC 2023 Bronze Medalist applying spatial loci and structured recall to codebases.',
      evidence: 'IAM WMC 2023, NeetCode DSA',
    },
  ];

  const shapePoints = '160,38 242,120 160,198 68,120';
  const current = axes[activePillar];

  return (
    <div className="p-6 rounded-[24px] bg-[var(--bg-secondary)] border border-[var(--separator)] shadow-[var(--shadow-sm)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
            Visual Profile
          </span>
          <h3 className="text-base font-display font-bold text-[var(--label-primary)]">
            Interactive Focus Map &amp; Cognitive Workflow
          </h3>
        </div>
        <span className="px-2.5 py-1 rounded-[8px] text-[10px] font-mono bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent-border)]">
          Click a pillar
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Diamond Radar */}
        <div className="md:col-span-7 flex flex-col items-center">
          <svg
            viewBox="0 0 360 245"
            className="w-full max-w-[340px] h-auto"
            role="img"
            aria-label="Interactive engineering capability radar across Full-Stack Web, 3D and WebGL, Data Systems, and Memory and Logic"
          >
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

            <line x1="160" y1="28" x2="160" y2="212" stroke="var(--separator)" />
            <line x1="68" y1="120" x2="252" y2="120" stroke="var(--separator)" />

            <motion.polygon
              points={shapePoints}
              fill="var(--accent)"
              fillOpacity="0.16"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinejoin="round"
              initial={shouldReduceMotion ? false : { scale: 0.65, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, ease: EASE_EXPO }}
              style={{ transformOrigin: '160px 120px' }}
            />

            {axes.map((ax, idx) => {
              const isSelected = idx === activePillar;
              return (
                <g
                  key={ax.label}
                  className="cursor-pointer"
                  onClick={() => setActivePillar(idx)}
                >
                  <circle
                    cx={ax.x}
                    cy={ax.y}
                    r={isSelected ? 7 : 4.5}
                    fill={isSelected ? 'var(--accent-amber)' : 'var(--accent)'}
                    stroke="var(--bg-secondary)"
                    strokeWidth="2"
                  />
                  <text
                    x={ax.lx}
                    y={ax.ly}
                    textAnchor={ax.anchor}
                    fill={isSelected ? 'var(--label-primary)' : 'var(--label-secondary)'}
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                    fontWeight={isSelected ? '700' : '600'}
                  >
                    {ax.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Accessible selector buttons matching radar axes */}
          <div className="flex flex-wrap justify-center gap-1.5 mt-2">
            {axes.map((ax, idx) => (
              <button
                key={ax.label}
                type="button"
                onClick={() => setActivePillar(idx)}
                aria-pressed={activePillar === idx}
                className={cn(
                  'px-3 py-2 rounded-[8px] text-[10px] font-mono border transition-colors min-h-[44px] min-w-[44px]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]',
                  activePillar === idx
                    ? 'bg-[var(--accent-subtle)] border-[var(--accent-border)] text-[var(--accent)] font-semibold'
                    : 'bg-[var(--bg-grouped)] border-[var(--separator)] text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
                )}
              >
                {ax.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mental-Athletics-to-Engineering Bridge + Selected Pillar Detail */}
        <div className="md:col-span-5 flex flex-col gap-2.5">
          <div className="p-3.5 rounded-[14px] bg-[var(--bg-grouped)] border border-[var(--accent-border)]">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)] font-semibold mb-1">
              {current.label}
            </div>
            <p className="text-xs text-[var(--label-primary)] leading-relaxed mb-2">
              {current.summary}
            </p>
            <div className="text-[10px] font-mono text-[var(--label-tertiary)]">
              Verified in <span className="text-[var(--label-secondary)]">{current.evidence}</span>
            </div>
          </div>

          {[
            { step: '01', title: 'Spatial Loci', desc: 'Visual mental indexing (WMC ’23)', color: 'var(--accent-amber)' },
            { step: '02', title: 'Schema Design', desc: 'Structured data models & APIs', color: 'var(--accent)' },
            { step: '03', title: 'Fast Debugging', desc: 'Rapid root-cause recall', color: 'var(--success)' },
          ].map((node) => (
            <div
              key={node.step}
              className="flex items-center gap-3 p-2.5 rounded-[14px] bg-[var(--bg-grouped)] border border-[var(--separator)]"
            >
              <span
                className="w-7 h-7 rounded-[9px] flex items-center justify-center text-[11px] font-mono font-bold shrink-0"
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   5. FOCUS CARD MINI PICTORIAL GLYPHS
   ========================================================================== */
export function FocusVisualGlyph({ index }: { index: number }) {
  if (index === 0) {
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
    return (
      <svg viewBox="0 0 80 34" className="w-20 h-8 opacity-85" aria-hidden="true">
        <path d="M6 27 C18 26, 22 15, 34 18 C46 21, 52 9, 74 7" fill="none" stroke="var(--accent-amber)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="34" cy="18" r="2.5" fill="var(--accent-amber)" />
        <circle cx="74" cy="7" r="3" fill="var(--accent-amber)" />
      </svg>
    );
  }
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
   6. INTERACTIVE TECHNOLOGY ECOSYSTEM + LEARNING STATUS MATRIX (SkillsSection)
   ========================================================================== */
export const LEARNING_STATUS_META: Record<
  LearningStatus,
  { label: string; shortLabel: string; colorVar: string; subtleVar: string; borderVar: string }
> = {
  applied: {
    label: 'Applied in Shipped Projects',
    shortLabel: 'Shipped',
    colorVar: 'var(--success)',
    subtleVar: 'var(--success-subtle)',
    borderVar: 'var(--success-border)',
  },
  active: {
    label: 'Actively Expanding',
    shortLabel: 'Expanding',
    colorVar: 'var(--accent)',
    subtleVar: 'var(--accent-subtle)',
    borderVar: 'var(--accent-border)',
  },
  learning: {
    label: 'Academic & Learning',
    shortLabel: 'Learning',
    colorVar: 'var(--accent-amber)',
    subtleVar: 'var(--accent-amber-subtle)',
    borderVar: 'var(--accent-amber-border)',
  },
};

export function SkillStatusBadge({ status }: { status: LearningStatus }) {
  const meta = LEARNING_STATUS_META[status];
  const Icon = status === 'applied' ? CheckCircle2 : status === 'active' ? Hammer : BookOpen;

  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] text-[10px] font-mono font-semibold border shrink-0"
      style={{
        color: meta.colorVar,
        backgroundColor: meta.subtleVar,
        borderColor: meta.borderVar,
      }}
      title={meta.label}
    >
      <Icon size={10} aria-hidden="true" />
      <span>{meta.shortLabel}</span>
    </span>
  );
}

export function SkillsEcosystemVisual({
  skills,
  activeStatus,
  onStatusSelect,
  activeLayer,
  onLayerSelect,
}: {
  skills: { name: string; status: LearningStatus; layer: EcosystemLayer; verifiedIn: string[] }[];
  activeStatus: LearningStatus | 'all';
  onStatusSelect: (status: LearningStatus | 'all') => void;
  activeLayer: EcosystemLayer | 'all';
  onLayerSelect: (layer: EcosystemLayer | 'all') => void;
}) {
  const statusCounts: Record<LearningStatus, number> = {
    applied: skills.filter((s) => s.status === 'applied').length,
    active: skills.filter((s) => s.status === 'active').length,
    learning: skills.filter((s) => s.status === 'learning').length,
  };
  const total = skills.length || 1;

  const layers: {
    id: EcosystemLayer;
    title: string;
    subtitle: string;
    icon: typeof Monitor;
    examples: string[];
  }[] = [
    {
      id: 'interface',
      title: '1. Client & Visual Layer',
      subtitle: 'Browser UI, 3D WebGL, Charts',
      icon: Monitor,
      examples: ['React 19', 'TypeScript', 'Next.js 15', 'Three.js'],
    },
    {
      id: 'logic',
      title: '2. Services & Real-Time',
      subtitle: 'APIs, XML Parsers, Sockets',
      icon: Cpu,
      examples: ['Python', 'FastAPI', 'WebSockets', 'Express'],
    },
    {
      id: 'data',
      title: '3. Persistence & State',
      subtitle: 'Offline Stores & Cloud Sync',
      icon: Database,
      examples: ['IndexedDB', 'SQLite', 'Firestore', 'Zustand'],
    },
    {
      id: 'foundation',
      title: '4. CS Core & Workflow',
      subtitle: 'B.Tech Foundations & CI/CD',
      icon: Wrench,
      examples: ['C', 'DSA', 'AI/ML Basics', 'Git / Actions'],
    },
  ];

  return (
    <div className="mb-8 p-5 md:p-6 rounded-[24px] bg-[var(--bg-secondary)] border border-[var(--separator)] shadow-[var(--shadow-sm)] space-y-5">
      {/* Learning Status Distribution Bar + Filter */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--label-secondary)]">
            Technology Ecosystem &amp; Learning Status ({total} Tracked)
          </span>
          <span className="text-[11px] font-mono text-[var(--label-tertiary)]">
            Filter by status or architecture layer
          </span>
        </div>

        {/* Proportional Status Bar */}
        <div className="flex h-3 w-full rounded-[10px] overflow-hidden bg-[var(--bg-grouped)] gap-0.5 p-0.5 border border-[var(--separator)] mb-3">
          {(['applied', 'active', 'learning'] as LearningStatus[]).map((status) => {
            const count = statusCounts[status];
            const pct = (count / total) * 100;
            const meta = LEARNING_STATUS_META[status];
            const isDimmed = activeStatus !== 'all' && activeStatus !== status;

            return (
              <button
                key={status}
                type="button"
                onClick={() => onStatusSelect(activeStatus === status ? 'all' : status)}
                title={`${meta.label}: ${count}`}
                aria-label={`Filter by ${meta.label} (${count})`}
                style={{
                  width: `${pct}%`,
                  backgroundColor: meta.colorVar,
                  opacity: isDimmed ? 0.25 : 0.9,
                }}
                className="h-full rounded-[6px] transition-opacity duration-200 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              />
            );
          })}
        </div>

        {/* Status Legend / Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onStatusSelect('all')}
            aria-pressed={activeStatus === 'all'}
            className={cn(
              'inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] text-xs font-mono border transition-colors min-h-[44px] min-w-[44px]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]',
              activeStatus === 'all'
                ? 'bg-[var(--accent-subtle)] border-[var(--accent-border)] text-[var(--label-primary)] font-semibold'
                : 'bg-[var(--bg-grouped)] border-[var(--separator)] text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
            )}
          >
            <span>All ({total})</span>
          </button>

          {(['applied', 'active', 'learning'] as LearningStatus[]).map((status) => {
            const meta = LEARNING_STATUS_META[status];
            const count = statusCounts[status];
            const isActive = activeStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => onStatusSelect(isActive ? 'all' : status)}
                aria-pressed={isActive}
                className={cn(
                  'inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] text-xs font-mono border transition-colors min-h-[44px]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]',
                  isActive
                    ? 'bg-[var(--bg-elevated)] text-[var(--label-primary)] font-semibold'
                    : 'bg-[var(--bg-grouped)] border-[var(--separator)] text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
                )}
                style={isActive ? { borderColor: meta.colorVar } : undefined}
              >
                <span
                  className="w-2.5 h-2.5 rounded-[4px] shrink-0"
                  style={{ backgroundColor: meta.colorVar }}
                  aria-hidden="true"
                />
                <span>{meta.label}</span>
                <span className="text-[10px] text-[var(--label-tertiary)] tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Connected 4-Layer Ecosystem Architecture Map */}
      <div className="pt-4 border-t border-[var(--separator)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {layers.map((layer, idx) => {
            const Icon = layer.icon;
            const count = skills.filter((s) => s.layer === layer.id).length;
            const isSelected = activeLayer === layer.id;

            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => onLayerSelect(isSelected ? 'all' : layer.id)}
                aria-pressed={isSelected}
                className={cn(
                  'relative p-3.5 rounded-[16px] border text-left transition-colors min-h-[84px] flex flex-col justify-between',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]',
                  isSelected
                    ? 'bg-[var(--accent-subtle)] border-[var(--accent-border)]'
                    : 'bg-[var(--bg-grouped)] border-[var(--separator)] hover:border-[var(--separator-strong)]'
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <Icon
                      size={15}
                      className={isSelected ? 'text-[var(--accent)]' : 'text-[var(--label-secondary)]'}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold text-[var(--label-primary)] truncate">
                      {layer.title}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[var(--label-tertiary)] tabular-nums shrink-0">
                    {count}
                  </span>
                </div>
                <div className="text-[11px] text-[var(--label-tertiary)] mb-2 truncate">
                  {layer.subtitle}
                </div>
                <div className="flex flex-wrap gap-1">
                  {layer.examples.map((ex) => (
                    <span
                      key={ex}
                      className="px-1.5 py-0.5 rounded-[5px] text-[10px] font-mono bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--label-secondary)]"
                    >
                      {ex}
                    </span>
                  ))}
                </div>

                {idx < layers.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-4 h-4 rounded-[5px] bg-[var(--bg-secondary)] border border-[var(--separator)] items-center justify-center text-[var(--accent)]"
                  >
                    <ArrowRight size={10} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* Keep legacy export name working if referenced */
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
  const palette = ['#FFC928', '#1C1D20', '#10B981', '#D99B00', '#60646D', '#946600'];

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
    </div>
  );
}

export function SkillDepthMeter({ count }: { count: number }) {
  const filled = Math.min(Math.max(count, 1), 4);
  return (
    <div
      className="flex items-center gap-0.5 shrink-0"
      aria-label={`Verified in ${count} context${count === 1 ? '' : 's'}`}
      title={`Verified in ${count} context${count === 1 ? '' : 's'}`}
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
   7. JOURNEY MILESTONE ILLUSTRATIONS (JourneySection)
   ========================================================================== */
export function MilestoneVisual({ year }: { year: string }) {
  const y = parseInt(year, 10);
  if (y <= 2019) {
    return (
      <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0" aria-hidden="true">
        <rect x="4" y="6" width="22" height="11" rx="4" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
        <rect x="18" y="23" width="28" height="11" rx="4" fill="var(--success-subtle)" stroke="var(--success)" strokeWidth="1.4" />
        <path d="M26 11 H48 V28 H46" fill="none" stroke="var(--label-tertiary)" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="48" cy="11" r="2.2" fill="var(--accent)" />
      </svg>
    );
  }
  if (y === 2021) {
    return (
      <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="56" height="32" rx="8" fill="var(--bg-grouped)" stroke="var(--separator-strong)" strokeWidth="1.3" />
        <path d="M14 14 L22 20 L14 26" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="27" y1="26" x2="42" y2="26" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="50" cy="12" r="2.5" fill="var(--accent)" />
      </svg>
    );
  }
  if (y === 2023) {
    return (
      <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0" aria-hidden="true">
        <circle cx="32" cy="22" r="11" fill="var(--accent-amber-subtle)" stroke="var(--accent-amber)" strokeWidth="1.7" />
        <path d="M23 5 L29 12 M41 5 L35 12" stroke="var(--accent-amber)" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="32" cy="22" r="4" fill="var(--accent-amber)" />
      </svg>
    );
  }
  if (year.includes('2030')) {
    return (
      <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0" aria-hidden="true">
        <path d="M8 28 L32 10 L56 28" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="10" r="3" fill="var(--accent)" />
        <circle cx="16" cy="28" r="2.5" fill="var(--success)" />
        <circle cx="48" cy="28" r="2.5" fill="var(--accent-amber)" />
        <line x1="12" y1="33" x2="52" y2="33" stroke="var(--separator-strong)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 40" className="w-16 h-10 shrink-0" aria-hidden="true">
      <rect x="6" y="7" width="16" height="11" rx="3" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.3" />
      <rect x="42" y="7" width="16" height="11" rx="3" fill="var(--success-subtle)" stroke="var(--success)" strokeWidth="1.3" />
      <rect x="24" y="23" width="16" height="11" rx="3" fill="var(--accent-amber-subtle)" stroke="var(--accent-amber)" strokeWidth="1.3" />
      <path d="M22 12 H42 M14 18 V28 H24 M50 18 V28 H40" fill="none" stroke="var(--label-tertiary)" strokeWidth="1.3" />
    </svg>
  );
}

/* ==========================================================================
   8. CURRENTLY BUILDING: STAGE PIPELINE (NO INVENTED PERCENTAGES)
   ========================================================================== */
export type BuildStage = 'Concept' | 'Architecture' | 'Prototype' | 'Active Build' | 'Hardening';

const BUILD_STAGES: BuildStage[] = [
  'Concept',
  'Architecture',
  'Prototype',
  'Active Build',
  'Hardening',
];

export function StagePipelineSchematic({
  id,
  currentStage,
  architectureFlow,
}: {
  id: string;
  currentStage: BuildStage;
  architectureFlow: string;
}) {
  const activeIdx = BUILD_STAGES.indexOf(currentStage);

  return (
    <div className="mb-4 p-3.5 rounded-[16px] bg-[var(--bg-grouped)] border border-[var(--separator)] space-y-3">
      <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
        <span className="text-[var(--label-tertiary)] truncate">{architectureFlow}</span>
        <span className="text-[var(--accent)] font-semibold shrink-0">
          Stage: {currentStage}
        </span>
      </div>

      {/* 5-Stage Discrete Pipeline */}
      <div
        className="grid grid-cols-5 gap-1.5"
        role="group"
        aria-label={`Development stage pipeline for ${id}: currently at ${currentStage}`}
      >
        {BUILD_STAGES.map((stage, idx) => {
          const isCompleted = idx < activeIdx;
          const isCurrent = idx === activeIdx;

          return (
            <div key={stage} className="flex flex-col gap-1">
              <div
                className={cn(
                  'h-2 rounded-[4px] border transition-colors',
                  isCurrent
                    ? 'bg-[var(--accent)] border-[var(--accent)]'
                    : isCompleted
                    ? 'bg-[var(--success)]/70 border-[var(--success)]/60'
                    : 'bg-[var(--bg-secondary)] border-[var(--separator)]'
                )}
              />
              <span
                className={cn(
                  'text-[9px] font-mono leading-tight truncate',
                  isCurrent
                    ? 'text-[var(--accent)] font-semibold'
                    : isCompleted
                    ? 'text-[var(--label-secondary)]'
                    : 'text-[var(--label-quaternary)]'
                )}
                title={stage}
              >
                {stage}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Keep legacy signature if needed */
export function BuildingSchematic({ id, progress }: { id: string; progress: number }) {
  const stage: BuildStage =
    progress >= 85 ? 'Hardening' : progress >= 65 ? 'Active Build' : 'Prototype';
  return (
    <StagePipelineSchematic
      id={id}
      currentStage={stage}
      architectureFlow={
        id === 'oweo'
          ? 'IndexedDB <-> Cloud Sync'
          : id === 'codeclash'
          ? 'Monaco <-> Sandbox WS'
          : 'Next 16 + Tailwind 4 + R3F'
      }
    />
  );
}

export function LearningAndDirectionPanel() {
  const tracks = [
    {
      icon: BookOpen,
      tag: 'Currently Learning',
      title: 'B.Tech CSE (AI/ML) Year 1 & DSA',
      items: ['C Programming & Memory Basics', 'NeetCode DSA in Python', 'Linear Algebra & AI/ML Foundations'],
      accent: 'var(--accent)',
    },
    {
      icon: Compass,
      tag: 'Near-Term (2026 - 2027)',
      title: 'SWE & Web Internships',
      items: ['Greater Noida, Noida, Delhi NCR & Remote', 'Production React / TypeScript / Next.js', 'FastAPI & Real-Time Data Pipelines'],
      accent: 'var(--success)',
    },
    {
      icon: Layers,
      tag: '2026 - 2030 Horizon',
      title: 'Systems & Applied AI Engineering',
      items: ['Offline-First & Reliable Architectures', 'Applied ML Integration in Web Products', 'Open-Source Case Studies & Benchmarks'],
      accent: 'var(--accent-amber)',
    },
  ];

  return (
    <div className="mt-8 p-6 rounded-[24px] bg-[var(--bg-secondary)] border border-[var(--separator)] shadow-[var(--shadow-sm)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
            Trajectory
          </span>
          <h3 className="text-lg font-display font-bold text-[var(--label-primary)]">
            Currently Learning &amp; Future Direction
          </h3>
        </div>
        <span className="px-2.5 py-1 rounded-[8px] text-[10px] font-mono bg-[var(--bg-grouped)] border border-[var(--separator)] text-[var(--label-tertiary)]">
          2026 - 2030 B.Tech Arc
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tracks.map((track, idx) => {
          const Icon = track.icon;
          return (
            <div
              key={track.tag}
              className="relative p-4 rounded-[18px] bg-[var(--bg-grouped)] border border-[var(--separator)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider"
                    style={{ color: track.accent }}
                  >
                    <Icon size={13} aria-hidden="true" />
                    <span>{track.tag}</span>
                  </span>
                  <span className="text-[10px] font-mono text-[var(--label-quaternary)]">
                    0{idx + 1}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[var(--label-primary)] mb-2.5">
                  {track.title}
                </h4>
                <ul className="space-y-1.5">
                  {track.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[var(--label-secondary)] leading-snug"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-[2px] mt-1.5 shrink-0"
                        style={{ backgroundColor: track.accent }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
   9. GITHUB LANGUAGE MIX BAR (ACCURATELY LABELLED)
   ========================================================================== */
export function GitHubLanguageBar({
  repos,
  langColors,
  totalPublicRepos,
}: {
  repos: { language?: string | null }[];
  langColors: Record<string, string>;
  totalPublicRepos?: number;
}) {
  const counts = new Map<string, number>();
  repos.forEach((r) => {
    const lang = r.language || 'Unknown';
    counts.set(lang, (counts.get(lang) || 0) + 1);
  });

  const entries = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const sampleCount = repos.length || 1;

  if (entries.length === 0) return null;

  return (
    <div className="mb-8 p-5 rounded-[22px] bg-[var(--bg-secondary)] border border-[var(--separator)] shadow-[var(--shadow-sm)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--label-secondary)]">
          Primary Language Mix (Sample of {sampleCount} Recently Updated Repos)
        </span>
        {typeof totalPublicRepos === 'number' && (
          <span className="text-[11px] font-mono text-[var(--label-tertiary)] tabular-nums">
            {totalPublicRepos} Total Public Repos on @Parthparthu
          </span>
        )}
      </div>

      <div className="flex h-3 w-full rounded-[10px] overflow-hidden bg-[var(--bg-grouped)] gap-0.5 p-0.5 mb-3">
        {entries.map(([lang, count]) => (
          <div
            key={lang}
            style={{
              width: `${(count / sampleCount) * 100}%`,
              backgroundColor: langColors[lang] || 'var(--accent)',
            }}
            className="h-full rounded-[6px]"
            title={`${lang}: ${count} of ${sampleCount} sampled repos (${Math.round((count / sampleCount) * 100)}%)`}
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
              {count}/{sampleCount} ({Math.round((count / sampleCount) * 100)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

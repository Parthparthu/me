/**
 * AboutSection: Biography, World Memory Championship recognition, and core technical focus areas.
 */
'use client';

import React, { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  Brain,
  Code2,
  TrendingUp,
  Award,
  Layers,
  type LucideIcon,
} from 'lucide-react';
import { profile } from '@/data/profile';
import { type FocusArea } from '@/types/profile';
import { LiquidGlass } from '@/components/glass/LiquidGlass';
import { ScrollRevealParagraph } from '@/components/motion/ScrollRevealParagraph';
import {
  CapabilityRadarVisual,
  FocusVisualGlyph,
  ProfileIllustrationCard,
} from '@/components/visuals/PictorialWidgets';
import { POINTER_REACTIVE_3D } from '@/lib/config';

const SPRING = { type: 'spring', stiffness: 280, damping: 28 } as const;

const ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Layers,
  TrendingUp,
  Brain,
  Trophy,
};

const FOCUS_COLORS = [
  { tint: 'cyan', accentVar: 'var(--accent)' },
  { tint: 'cyan', accentVar: 'var(--accent)' },
  { tint: 'amber', accentVar: 'var(--accent-amber)' },
  { tint: 'amber', accentVar: 'var(--accent-amber)' },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 px-4 md:px-8 max-w-7xl mx-auto w-full scroll-mt-24"
      aria-label="About Pradyumna"
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={SPRING}
        className="mb-14"
      >
        <span className="section-label">
          <span aria-hidden="true">#</span>
          About
        </span>
        <h2 className="section-title text-[var(--text-primary)] mt-1">
          Personal Profile &amp; Academic Path
        </h2>
        <p className="section-subtitle mt-2">
          Visual snapshot of my background, undergraduate specialization, and how competitive memory discipline informs my engineering.
        </p>
        <div className="mt-8 p-5 sm:p-6 rounded-[20px] bg-[var(--bg-secondary)] border border-[var(--separator)] shadow-[var(--shadow-sm)] max-w-4xl">
          <ScrollRevealParagraph
            text="Programming since 2019 and competing as a World Memory Championship Bronze Medalist, I apply spatial indexing and structured recall to build offline-first PWAs, financial data tools, and interactive 3D web systems."
            className="text-lg sm:text-xl md:text-2xl font-display font-medium leading-relaxed text-[var(--text-primary)]"
          />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Illustrated Profile + Education Roadmap + Interactive Focus Map */}
        <motion.div
          className="lg:col-span-7 flex flex-col gap-5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={SPRING}
        >
          <ProfileIllustrationCard
            institution={profile.education.institution}
            location={profile.education.location}
            degree={profile.education.degree}
            field={profile.education.field}
            period={profile.education.period}
            year={profile.education.year}
          />

          {/* Interactive Capability Radar & Memory-to-Systems Bridge */}
          <CapabilityRadarVisual />
        </motion.div>

        {/* Right column: WMC Highlight + 4 Focus Area Visual Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* WMC Bronze Medal highlight */}
          <LiquidGlass
            elevation={3}
            tint="amber"
            radius={24}
            className="p-5"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex-shrink-0 w-11 h-11 rounded-[14px] bg-[var(--accent-amber-subtle)] border border-[var(--accent-amber-border)] flex items-center justify-center">
                <Trophy size={20} className="text-[var(--accent-amber)]" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-bold tracking-wider uppercase font-mono text-[var(--accent-amber)]">
                    IAM World Memory Championship &middot; 2023
                  </span>
                  <Award size={13} className="text-[var(--accent-amber)]" aria-hidden="true" />
                </div>
                <p className="text-[var(--text-primary)] font-semibold text-sm leading-snug">
                  Bronze Medalist (Top Amateur): Spatial loci and structured recall applied directly to system design and debugging.
                </p>
              </div>
            </div>
          </LiquidGlass>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.focusAreas.map((area, index) => (
              <FocusTiltCard key={area.label} area={area} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface FocusTiltCardProps {
  area: FocusArea;
  index: number;
}

function FocusTiltCard({ area, index }: FocusTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const ticking = useRef(false);

  const cfg = FOCUS_COLORS[index % FOCUS_COLORS.length];
  const Icon = ICON_MAP[area.icon] || Code2;

  const handlePointerEnter = useCallback(() => {
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!POINTER_REACTIVE_3D || !cardRef.current || ticking.current) return;
    if (!rectRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
    ticking.current = true;
    const clientX = e.clientX;
    const clientY = e.clientY;

    requestAnimationFrame(() => {
      if (cardRef.current && rectRef.current) {
        const x = (clientX - rectRef.current.left) / rectRef.current.width;
        const y = (clientY - rectRef.current.top) / rectRef.current.height;
        const rx = (y - 0.5) * -10;
        const ry = (x - 0.5) * 10;
        cardRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
      }
      ticking.current = false;
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    rectRef.current = null;
    if (cardRef.current) {
      cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ ...SPRING, delay: index * 0.06 }}
      className="perspective-1000 h-full"
    >
      <div
        ref={cardRef}
        tabIndex={0}
        role="region"
        aria-label={area.label}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
          transition: 'transform 200ms ease-out',
        }}
        className="group relative h-full rounded-[26px] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] select-none active:scale-[0.99] transition-transform"
      >
        <LiquidGlass
          elevation={2}
          tint={cfg.tint as 'cyan' | 'amber'}
          radius={26}
          dynamicLight={POINTER_REACTIVE_3D}
          className="p-5 h-full flex flex-col justify-between border border-[var(--separator)] group-hover:border-[var(--accent-border)] group-focus-visible:border-[var(--accent)] transition-[border-color,box-shadow] duration-[var(--dur-base)]"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div
                className="w-10 h-10 rounded-[14px] flex items-center justify-center flex-shrink-0"
                style={{
                  background: cfg.tint === 'amber' ? 'var(--accent-amber-subtle)' : 'var(--accent-subtle)',
                  border: `1px solid ${cfg.tint === 'amber' ? 'var(--accent-amber-border)' : 'var(--accent-border)'}`,
                }}
              >
                <Icon
                  size={20}
                  style={{ color: cfg.accentVar }}
                  aria-hidden="true"
                />
              </div>
              <FocusVisualGlyph index={index} />
            </div>

            <h3 className="font-semibold text-sm text-[var(--text-primary)] mb-1.5 group-hover:text-[var(--accent)] transition-colors">
              {area.label}
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {area.description}
            </p>
          </div>

          {area.technologies && area.technologies.length > 0 && (
            <div className="mt-4 pt-3 border-t border-[var(--separator)] flex flex-wrap gap-1.5">
              {area.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-[10px] font-mono font-medium rounded-[var(--radius-xs)] bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--text-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </LiquidGlass>
      </div>
    </motion.div>
  );
}

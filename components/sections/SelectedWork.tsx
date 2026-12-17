'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion, type MotionValue } from 'motion/react';
import { ArrowRight, ArrowsOutSimple, X } from '@phosphor-icons/react';
import { Github } from '@/components/icons/SocialIcons';
import { projects } from '@/data/projects';
import GlareHover from '@/components/GlareHover';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { ActionPill } from '@/components/ui/ActionPill';
import { ProjectArchitectureDiagram } from '@/components/visuals/ProjectArchitectureDiagram';
import { getAssetPath } from '@/lib/utils';
import type { Project } from '@/types/project';

const FLAGSHIP_SLUGS = ['numora', 'oweo', 'insidertracker'] as const;
const SECONDARY_SLUGS = ['bilingsystem', 'stockscreener', 'codeclash-ai'] as const;
const EASE_STUDIO = [0.32, 0.72, 0, 1] as const;

interface StickyCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onInspect: (p: Project) => void;
}

function StickyFlagshipCard({ project, index, total, progress, onInspect }: StickyCardProps) {
  const reduceMotion = useReducedMotion();
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  const primaryMedia =
    project.slug === 'numora'
      ? '/projects/numora.png'
      : project.slug === 'oweo'
      ? '/projects/oweo.svg'
      : '/images/systems-editorial.jpg';

  const secondaryMedia =
    project.slug === 'numora'
      ? '/images/studio-detail.jpg'
      : project.slug === 'oweo'
      ? '/projects/oweo.svg'
      : '/projects/insidertracker.svg';

  return (
    <div className="lg:sticky lg:top-24 lg:min-h-[76dvh] flex items-start justify-center py-4">
      <motion.article
        style={
          reduceMotion
            ? undefined
            : {
                scale,
                top: `${index * 20}px`,
              }
        }
        className="relative w-full origin-top rounded-[32px] md:rounded-[44px] border border-[var(--separator-strong)] bg-[var(--bg-secondary)] p-5 sm:p-7 md:p-8 shadow-[var(--shadow-lg)] will-change-transform"
      >
        {/* Top Row: Monumental Number, Title & Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--separator)]">
          <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
            <span className="font-display font-black text-4xl sm:text-6xl leading-none tracking-tight text-[var(--accent)] tabular-nums shrink-0">
              0{index + 1}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--label-tertiary)]">
                  {project.category}
                </span>
                <span className="text-[var(--label-quaternary)]">&middot;</span>
                <span className="text-[11px] font-mono text-[var(--success)]">
                  {project.status}
                </span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-display font-bold tracking-tight text-[var(--label-primary)] truncate">
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onInspect(project)}
              aria-label={`Quick inspect ${project.name}`}
              className="w-11 h-11 rounded-full inline-flex items-center justify-center border border-[var(--separator-strong)] bg-[var(--bg-grouped)] text-[var(--label-secondary)] hover:text-[var(--label-primary)] transition-colors"
            >
              <ArrowsOutSimple size={16} aria-hidden="true" />
            </button>

            {project.liveUrl && (
              <ActionPill href={project.liveUrl} external variant="secondary">
                Live Project
              </ActionPill>
            )}

            <ActionPill href={`/projects/${project.slug}`}>
              Case Study
            </ActionPill>
          </div>
        </div>

        {/* Bottom 2-Column Editorial Grid (40% Stacked Info + 60% Primary Media) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="p-4 sm:p-5 rounded-[22px] bg-[var(--bg-grouped)] border border-[var(--separator)] space-y-2">
              <p className="text-sm sm:text-base text-[var(--label-secondary)] leading-relaxed">
                {project.shortDescription}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--label-tertiary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.slug === 'oweo' ? (
              <ProjectArchitectureDiagram
                architecture={project.caseStudy.architecture}
                compact
                className="flex-1 flex flex-col justify-center"
              />
            ) : (
              <div className="relative h-[160px] sm:h-[200px] rounded-[22px] overflow-hidden border border-[var(--separator)] bg-[#08090B]">
                <Image
                  src={getAssetPath(secondaryMedia)}
                  alt={`${project.name} architecture schematic`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <GlareHover
              width="100%"
              height="100%"
              borderRadius="24px"
              glareColor="#FFC900"
              glareOpacity={0.18}
              glareSize={30}
              mode="hover"
              className="border border-[var(--separator)] bg-[#08090B] min-h-[240px] sm:min-h-[340px]"
            >
              <div className="relative w-full h-full min-h-[240px] sm:min-h-[340px] overflow-hidden bg-[#08090B]">
                <Image
                  src={getAssetPath(primaryMedia)}
                  alt={project.imageAlt || `${project.name} showcase`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-top"
                />
              </div>
            </GlareHover>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function SelectedWork() {
  const stackRef = useRef<HTMLDivElement>(null);
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  const flagshipProjects = FLAGSHIP_SLUGS.map((s) => projects.find((p) => p.slug === s)).filter(
    Boolean
  ) as Project[];
  const secondaryProjects = SECONDARY_SLUGS.map((s) => projects.find((p) => p.slug === s)).filter(
    Boolean
  ) as Project[];

  useEffect(() => {
    if (!expandedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setExpandedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const t = setTimeout(() => closeRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      clearTimeout(t);
    };
  }, [expandedProject]);

  return (
    <section
      id="selected-work"
      aria-label="Selected engineering work"
      className="py-24 sm:py-32 px-4 sm:px-8 border-t border-[var(--separator)]"
    >
      <div className="max-w-[1400px] mx-auto w-full space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2 className="hero-heading font-display font-black uppercase text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.94] tracking-[-0.03em]">
              Selected Work
            </h2>
            <p className="text-base text-[var(--label-secondary)] leading-relaxed">
              Flagship client-side PWAs, financial data pipelines, and systems built with documented architectural tradeoffs.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[var(--accent)] hover:underline min-h-[44px] shrink-0"
          >
            <span>Browse All {projects.length} Projects</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {/* Sticky-Stacking Flagship Projects (01 - 03) */}
        <div ref={stackRef} className="relative space-y-6 lg:space-y-0">
          {flagshipProjects.map((project, index) => (
            <StickyFlagshipCard
              key={project.id}
              project={project}
              index={index}
              total={flagshipProjects.length}
              progress={scrollYProgress}
              onInspect={setExpandedProject}
            />
          ))}
        </div>

        {/* Additional Systems Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
          {secondaryProjects.map((project) => (
            <DoubleBezel
              key={project.id}
              as="article"
              outerRadius="lg"
              innerClassName="p-6 flex flex-col justify-between gap-5 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-[var(--accent)]">{project.category}</span>
                  <button
                    type="button"
                    onClick={() => setExpandedProject(project)}
                    aria-label={`Inspect ${project.name}`}
                    className="w-9 h-9 rounded-full inline-flex items-center justify-center border border-[var(--separator)] bg-[var(--bg-grouped)] text-[var(--label-tertiary)] hover:text-[var(--label-primary)]"
                  >
                    <ArrowsOutSimple size={14} aria-hidden="true" />
                  </button>
                </div>
                <h3 className="text-xl font-display font-bold text-[var(--label-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-[var(--label-secondary)] leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--separator)] flex items-center justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--label-primary)] hover:text-[var(--accent)] min-h-[40px]"
                >
                  <span>Case Study</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} GitHub`}
                    className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[var(--label-secondary)] hover:text-[var(--label-primary)] hover:bg-[var(--bg-hover)]"
                  >
                    <Github size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </DoubleBezel>
          ))}
        </div>
      </div>

      {/* Inspection Modal */}
      <AnimatePresence>
        {expandedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${expandedProject.name} architectural summary`}
            className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpandedProject(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_STUDIO }}
              style={{ overscrollBehavior: 'contain' }}
              className="relative z-10 w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-[28px] p-1.5 bg-[var(--bezel-outer)] ring-1 ring-[var(--separator-strong)] shadow-[var(--shadow-lg)]"
            >
              <div className="rounded-[22px] bg-[var(--bg-secondary)] border border-[var(--separator)] p-6 sm:p-8 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-[var(--accent)]">
                      {expandedProject.category} &middot; {expandedProject.date}
                    </span>
                    <h3 className="text-2xl font-display font-bold text-[var(--label-primary)] mt-1">
                      {expandedProject.name}
                    </h3>
                    <p className="text-sm text-[var(--label-secondary)] mt-1">
                      {expandedProject.tagline}
                    </p>
                  </div>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setExpandedProject(null)}
                    aria-label="Close modal"
                    className="w-11 h-11 rounded-full border border-[var(--separator)] bg-[var(--bg-grouped)] inline-flex items-center justify-center text-[var(--label-secondary)] hover:text-[var(--label-primary)]"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <ProjectArchitectureDiagram architecture={expandedProject.caseStudy.architecture} />

                <div className="grid sm:grid-cols-2 gap-4 text-sm text-[var(--label-secondary)] leading-relaxed">
                  <div className="p-4 rounded-[14px] bg-[var(--bg-grouped)] border border-[var(--separator)]">
                    <div className="text-xs font-mono uppercase tracking-wider text-[var(--label-tertiary)] mb-1">
                      Problem
                    </div>
                    <p>{expandedProject.caseStudy.problem}</p>
                  </div>
                  <div className="p-4 rounded-[14px] bg-[var(--bg-grouped)] border border-[var(--separator)]">
                    <div className="text-xs font-mono uppercase tracking-wider text-[var(--label-tertiary)] mb-1">
                      Solution
                    </div>
                    <p>{expandedProject.caseStudy.solution}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--separator)]">
                  <ActionPill
                    href={`/projects/${expandedProject.slug}`}
                    onClick={() => setExpandedProject(null)}
                  >
                    Read Full Case Study
                  </ActionPill>

                  {expandedProject.liveUrl && (
                    <ActionPill href={expandedProject.liveUrl} external variant="secondary">
                      Live App
                    </ActionPill>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

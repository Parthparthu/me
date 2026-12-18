'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { MagnifyingGlass, X, ArrowUpRight, ArrowRight, ArrowsOutSimple } from '@phosphor-icons/react';
import { Github } from '@/components/icons/SocialIcons';
import { projects } from '@/data/projects';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { ActionPill } from '@/components/ui/ActionPill';
import { ProjectArchitectureDiagram } from '@/components/visuals/ProjectArchitectureDiagram';
import { cn, getAssetPath } from '@/lib/utils';
import type { Project } from '@/types/project';

const CATEGORIES = [
  'All',
  'Web / PWA',
  'Full-Stack / Systems',
  'Real-Time / Financial',
  'Software / Tools',
];

const TIERS = ['All', 'Flagship', 'Utility'];
const EASE_STUDIO = [0.32, 0.72, 0, 1] as const;

export default function ProjectsPageClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTier, setSelectedTier] = useState('All');
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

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
    const t = setTimeout(() => modalCloseRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      clearTimeout(t);
    };
  }, [expandedProject]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));

      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      const matchesTier = selectedTier === 'All' || project.tier === selectedTier;
      return matchesSearch && matchesCategory && matchesTier;
    });
  }, [searchQuery, selectedCategory, selectedTier]);

  return (
    <div className="max-w-[1400px] mx-auto w-full space-y-10">
      <div className="space-y-3 max-w-2xl">
        <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
          Archive
        </span>
        <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-[-0.03em] text-[var(--label-primary)]">
          All Projects
        </h1>
        <p className="text-base text-[var(--label-secondary)] leading-relaxed">
          Every public engineering system, offline-first PWA, financial parser, and software utility with case studies.
        </p>
      </div>

      {/* Filter Bar */}
      <DoubleBezel outerRadius="lg" innerClassName="p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <MagnifyingGlass
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--label-tertiary)]"
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder="Search projects or technologies…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search projects"
              className="w-full rounded-[10px] bg-[var(--bg-grouped)] border border-[var(--separator)] py-2.5 pl-10 pr-10 text-sm text-[var(--label-primary)] placeholder:text-[var(--label-tertiary)] min-h-[44px] focus:outline-none focus:border-[var(--accent)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full inline-flex items-center justify-center text-[var(--label-tertiary)] hover:text-[var(--label-primary)]"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="inline-flex p-1 rounded-full bg-[var(--bg-grouped)] border border-[var(--separator)] w-fit">
            {TIERS.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={cn(
                  'relative px-3.5 py-1.5 rounded-full text-xs font-medium min-h-[36px] transition-colors',
                  selectedTier === tier
                    ? 'text-[#08090B] font-semibold'
                    : 'text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
                )}
              >
                {selectedTier === tier && (
                  <motion.span
                    layoutId="catalog-tier-pill"
                    className="absolute inset-0 rounded-full bg-[var(--accent-vivid)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tier}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--separator)]">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors min-h-[36px]',
                    active
                      ? 'bg-[var(--bg-elevated)] border-[var(--accent-border)] text-[var(--accent)]'
                      : 'bg-[var(--bg-grouped)] border-[var(--separator)] text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono text-[var(--label-tertiary)] tabular-nums">
            {filteredProjects.length} of {projects.length} shown
          </span>
        </div>
      </DoubleBezel>

      {/* Grid */}
      {filteredProjects.length === 0 ? (
        <DoubleBezel outerRadius="lg" innerClassName="p-12 text-center space-y-3">
          <p className="text-base text-[var(--label-secondary)]">No projects match your current filters.</p>
          <ActionPill
            variant="secondary"
            showArrow={false}
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedTier('All');
            }}
          >
            Reset Filters
          </ActionPill>
        </DoubleBezel>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <DoubleBezel
              key={project.id}
              as="article"
              outerRadius="lg"
              innerClassName="p-6 flex flex-col justify-between gap-5 group"
            >
              <div className="space-y-4">
                {project.image && (
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block relative aspect-[16/10] w-full rounded-[14px] overflow-hidden border border-[var(--separator)] bg-[#08090B]"
                  >
                    <Image
                      src={getAssetPath(project.image)}
                      alt={project.imageAlt || `${project.name} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03]"
                    />
                  </Link>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--bg-grouped)] border border-[var(--separator)] text-[var(--label-secondary)]">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-[var(--accent)]">{project.tier}</span>
                    <button
                      type="button"
                      onClick={() => setExpandedProject(project)}
                      aria-label={`Inspect ${project.name}`}
                      className="w-9 h-9 rounded-full inline-flex items-center justify-center border border-[var(--separator)] bg-[var(--bg-grouped)] text-[var(--label-tertiary)] hover:text-[var(--label-primary)]"
                    >
                      <ArrowsOutSimple size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-display font-bold text-[var(--label-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {project.name}
                  </h2>
                  <p className="text-sm text-[var(--label-secondary)] leading-relaxed mt-1.5">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[var(--bg-grouped)] border border-[var(--separator)] text-[var(--label-tertiary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--separator)] flex items-center justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--label-primary)] hover:text-[var(--accent)] min-h-[40px]"
                >
                  <span>Case Study</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-1.5">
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
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} live site`}
                      className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[var(--accent)] hover:bg-[var(--accent-subtle)]"
                    >
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </DoubleBezel>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {expandedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${expandedProject.name} preview`}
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
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_STUDIO }}
              style={{ overscrollBehavior: 'contain' }}
              className="relative z-10 w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-[28px] p-1.5 bg-[var(--bezel-outer)] ring-1 ring-[var(--separator-strong)] shadow-[var(--shadow-lg)]"
            >
              <div className="rounded-[22px] bg-[var(--bg-secondary)] border border-[var(--separator)] p-6 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-[var(--accent)]">{expandedProject.category}</span>
                    <h2 className="text-2xl font-display font-bold text-[var(--label-primary)] mt-1">
                      {expandedProject.name}
                    </h2>
                    <p className="text-sm text-[var(--label-secondary)] mt-0.5">{expandedProject.tagline}</p>
                  </div>
                  <button
                    ref={modalCloseRef}
                    type="button"
                    onClick={() => setExpandedProject(null)}
                    aria-label="Close modal"
                    className="w-11 h-11 rounded-full border border-[var(--separator)] bg-[var(--bg-grouped)] inline-flex items-center justify-center"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <ProjectArchitectureDiagram architecture={expandedProject.caseStudy.architecture} />

                <div className="space-y-2 text-sm text-[var(--label-secondary)]">
                  <p><strong className="text-[var(--label-primary)]">Problem:</strong> {expandedProject.caseStudy.problem}</p>
                  <p><strong className="text-[var(--label-primary)]">Solution:</strong> {expandedProject.caseStudy.solution}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--separator)]">
                  <ActionPill href={`/projects/${expandedProject.slug}`} onClick={() => setExpandedProject(null)}>
                    Full Case Study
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
    </div>
  );
}

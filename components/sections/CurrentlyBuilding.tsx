/**
 * CurrentlyBuilding: Status cards for active technical work and codebases in progress.
 */
'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Hammer, Laptop, Terminal, type LucideIcon } from 'lucide-react';
import { LiquidGlass } from '@/components/glass/LiquidGlass';
import { BuildingSchematic } from '@/components/visuals/PictorialWidgets';

interface CurrentProject {
  id: string;
  name: string;
  task: string;
  status: string;
  progress: number;
  icon: LucideIcon;
  url: string;
}

const CURRENT_PROJECTS: CurrentProject[] = [
  {
    id: 'oweo',
    name: 'Oweo',
    task: 'Implementing recurring expense templates and biometric authentication',
    status: 'Active Development',
    progress: 78,
    icon: Laptop,
    url: 'https://github.com/Parthparthu/Oweo',
  },
  {
    id: 'codeclash',
    name: 'CodeClash AI',
    task: 'Designing sandboxed Python code evaluation and WebSocket match synchronization',
    status: 'Product Concept',
    progress: 45,
    icon: Terminal,
    url: 'https://github.com/Parthparthu/MVP',
  },
  {
    id: 'portfolio-v2',
    name: 'Portfolio v2',
    task: 'Next.js 16 + Tailwind v4 pictorial visuals and curved design system',
    status: 'In Progress',
    progress: 92,
    icon: Hammer,
    url: 'https://github.com/Parthparthu',
  },
];

const SPRING = { type: 'spring', stiffness: 280, damping: 28 } as const;

export function CurrentlyBuilding() {
  return (
    <section
      id="now"
      className="py-24 px-4 md:px-8 max-w-6xl mx-auto w-full scroll-mt-24"
      aria-label="Currently Building"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={SPRING}
        className="mb-12"
      >
        <span className="section-label">
          <span aria-hidden="true">#</span>
          Now
        </span>
        <h2 className="section-title text-[var(--text-primary)] mt-1">
          Currently Building
        </h2>
        <p className="section-subtitle mt-2">
          Active engineering tasks, architectural experiments, and commits in progress.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {CURRENT_PROJECTS.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ ...SPRING, delay: index * 0.08 }}
            >
              <LiquidGlass
                elevation={2}
                tint="neutral"
                radius={24}
                className="h-full p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2.5 rounded-[14px] bg-[var(--bg-surface-active)] border border-[var(--border-subtle)] text-[var(--accent-primary)]">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    {project.url !== '#' && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] rounded-[12px] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
                        aria-label={`View ${project.name} on GitHub`}
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 leading-tight">
                    {project.name}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                    {project.task}
                  </p>

                  <BuildingSchematic id={project.id} progress={project.progress} />
                </div>

                {/* Status indicator */}
                <div className="flex items-center gap-2 pt-4 border-t border-[var(--border-subtle)] font-mono">
                  <div className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </div>
                  <span className="text-xs font-medium leading-none text-[var(--text-secondary)]">
                    {project.status}
                  </span>
                </div>
              </LiquidGlass>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

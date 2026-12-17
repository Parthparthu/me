import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle } from '@phosphor-icons/react/dist/ssr';
import { Github } from '@/components/icons/SocialIcons';
import { projects } from '@/data/projects';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { ActionPill } from '@/components/ui/ActionPill';
import { ProjectArchitectureDiagram } from '@/components/visuals/ProjectArchitectureDiagram';
import { getAssetPath } from '@/lib/utils';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.name}: Engineering Case Study`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  if (!project) notFound();

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;
  const caseStudy = project.caseStudy;

  return (
    <article className="min-h-screen pt-28 pb-24 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-[var(--label-secondary)] hover:text-[var(--label-primary)] transition-colors min-h-[44px]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </div>

        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--label-primary)]">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-[var(--bg-grouped)] border border-[var(--separator)] text-[var(--label-secondary)] tabular-nums">
              {project.date}
            </span>
            <span className="px-3 py-1 rounded-full bg-[var(--accent-subtle)] border border-[var(--accent-border)] text-[var(--accent)]">
              {project.status}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-[-0.03em] text-[var(--label-primary)]">
            {project.name}
          </h1>

          <p className="text-lg text-[var(--label-secondary)] leading-relaxed">
            {project.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <ActionPill href={project.liveUrl} external>
                Live Deployment
              </ActionPill>
            )}
            {project.repositoryUrl && (
              <ActionPill
                href={project.repositoryUrl}
                external
                variant="secondary"
                icon={<Github size={15} />}
              >
                GitHub Repository
              </ActionPill>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--separator)]">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-2.5 py-1 rounded-md bg-[var(--bg-grouped)] border border-[var(--separator)] text-[var(--label-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {project.image && (
          <DoubleBezel outerRadius="xl" innerClassName="p-2">
            <div className="relative w-full aspect-[16/9] rounded-[16px] overflow-hidden bg-[#16171A] border border-[var(--separator)]">
              <Image
                src={getAssetPath(project.image)}
                alt={project.imageAlt || `${project.name} preview`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 900px"
                priority
              />
            </div>
          </DoubleBezel>
        )}

        <div className="grid md:grid-cols-2 gap-5">
          {caseStudy.problem && (
            <DoubleBezel outerRadius="lg" innerClassName="p-6 space-y-2">
              <h2 className="text-lg font-display font-bold text-[var(--label-primary)]">The Problem</h2>
              <p className="text-sm text-[var(--label-secondary)] leading-relaxed">{caseStudy.problem}</p>
            </DoubleBezel>
          )}
          {caseStudy.solution && (
            <DoubleBezel outerRadius="lg" innerClassName="p-6 space-y-2">
              <h2 className="text-lg font-display font-bold text-[var(--label-primary)]">The Solution</h2>
              <p className="text-sm text-[var(--label-secondary)] leading-relaxed">{caseStudy.solution}</p>
            </DoubleBezel>
          )}
        </div>

        {caseStudy.architecture && (
          <ProjectArchitectureDiagram architecture={caseStudy.architecture} />
        )}

        {caseStudy.keyFeatures?.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-[var(--label-primary)]">Key Features</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {caseStudy.keyFeatures.map((feature, idx) => (
                <DoubleBezel key={idx} outerRadius="lg" innerClassName="p-4 flex items-start gap-3">
                  <CheckCircle size={17} weight="fill" className="text-[var(--success)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm text-[var(--label-secondary)] leading-relaxed">{feature}</span>
                </DoubleBezel>
              ))}
            </div>
          </section>
        )}

        {caseStudy.engineeringDecisions?.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-[var(--label-primary)]">Engineering Decisions</h2>
            <div className="space-y-4">
              {caseStudy.engineeringDecisions.map((decision, idx) => (
                <DoubleBezel key={idx} outerRadius="lg" innerClassName="p-6 space-y-2">
                  <h3 className="text-base font-display font-bold text-[var(--label-primary)]">{decision.decision}</h3>
                  <p className="text-sm text-[var(--label-secondary)] leading-relaxed">
                    <strong className="text-[var(--label-primary)]">Rationale:</strong> {decision.rationale}
                  </p>
                  {decision.tradeoff && (
                    <p className="text-sm text-[var(--label-secondary)] leading-relaxed">
                      <strong className="text-[var(--accent)]">Tradeoff:</strong> {decision.tradeoff}
                    </p>
                  )}
                </DoubleBezel>
              ))}
            </div>
          </section>
        )}

        <footer className="pt-8 border-t border-[var(--separator)] flex flex-col sm:flex-row justify-between gap-4">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--separator)] hover:border-[var(--accent-border)] transition-colors sm:w-1/2"
            >
              <span className="text-xs font-mono text-[var(--label-tertiary)] flex items-center gap-1">
                <ArrowLeft size={12} aria-hidden="true" />
                <span>Previous</span>
              </span>
              <span className="font-display font-bold text-base text-[var(--label-primary)] mt-1 block">
                {prevProject.name}
              </span>
            </Link>
          ) : (
            <div className="sm:w-1/2" />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--separator)] hover:border-[var(--accent-border)] transition-colors sm:w-1/2 text-right"
            >
              <span className="text-xs font-mono text-[var(--label-tertiary)] flex items-center gap-1 justify-end">
                <span>Next</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-base text-[var(--label-primary)] mt-1 block">
                {nextProject.name}
              </span>
            </Link>
          )}
        </footer>
      </div>
    </article>
  );
}

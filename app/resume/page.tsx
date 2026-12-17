import { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  DownloadSimple,
  EnvelopeSimple,
  ArrowUpRight,
  Trophy,
  GraduationCap,
  MapPin,
} from '@phosphor-icons/react/dist/ssr';
import { Github, Linkedin } from '@/components/icons/SocialIcons';
import { profile } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import { projects } from '@/data/projects';
import { verifiedCertificates } from '@/data/achievements';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { ActionPill } from '@/components/ui/ActionPill';
import { getAssetPath } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Curriculum Vitae and technical resume of Pradyumna, CSE (AI/ML) student at GL Bajaj ITM.',
};

export default function ResumePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-8 max-w-5xl mx-auto w-full space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[var(--label-secondary)] hover:text-[var(--label-primary)] transition-colors min-h-[44px]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <ActionPill
          href={getAssetPath('/resume.pdf')}
          external
          icon={<DownloadSimple size={15} weight="bold" />}
        >
          Download PDF
        </ActionPill>
      </div>

      <DoubleBezel outerRadius="xl" innerClassName="p-6 sm:p-10 space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[var(--separator)]">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-[var(--label-primary)] tracking-tight">
              {profile.name}
            </h1>
            <p className="text-sm sm:text-base text-[var(--accent)] font-medium">
              {profile.title}
            </p>
            <p className="text-xs font-mono text-[var(--label-secondary)] flex items-center gap-1.5">
              <MapPin size={14} className="text-[var(--label-tertiary)]" aria-hidden="true" />
              <span>{profile.education.location}</span>
            </p>
          </div>

          <div className="flex flex-col gap-1.5 text-xs font-mono text-[var(--label-secondary)]">
            <a href="mailto:pradyumna05@outlook.in" className="inline-flex items-center gap-2 hover:text-[var(--label-primary)] py-1">
              <EnvelopeSimple size={15} className="text-[var(--accent)]" aria-hidden="true" />
              <span>pradyumna05@outlook.in</span>
            </a>
            <a href="https://github.com/Parthparthu" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--label-primary)] py-1">
              <Github size={15} aria-hidden="true" />
              <span>github.com/Parthparthu</span>
            </a>
            <a href="https://www.linkedin.com/in/pradyumna05" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--label-primary)] py-1">
              <Linkedin size={15} className="text-[var(--accent)]" aria-hidden="true" />
              <span>linkedin.com/in/pradyumna05</span>
            </a>
          </div>
        </div>

        {/* Education & Distinction */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--label-tertiary)]">
            Education &amp; Honors
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[var(--bg-grouped)] border border-[var(--separator)] space-y-1.5">
              <div className="flex items-center gap-2 font-display font-bold text-[var(--label-primary)]">
                <GraduationCap size={17} className="text-[var(--accent)]" aria-hidden="true" />
                <span>{profile.education.degree} ({profile.education.year})</span>
              </div>
              <p className="text-xs text-[var(--accent)]">{profile.education.field}</p>
              <p className="text-xs text-[var(--label-secondary)]">{profile.education.institution}</p>
              <p className="text-[11px] font-mono text-[var(--label-tertiary)] pt-1 tabular-nums">{profile.education.period}</p>
            </div>

            <div className="p-5 rounded-2xl bg-[var(--accent-subtle)] border border-[var(--accent-border)] space-y-1.5">
              <div className="flex items-center gap-2 font-display font-bold text-[var(--label-primary)]">
                <Trophy size={17} weight="fill" className="text-[var(--accent)]" aria-hidden="true" />
                <span>World Memory Championship 2023</span>
              </div>
              <p className="text-xs font-medium text-[var(--accent)]">Bronze Medalist (Top Amateur)</p>
              <p className="text-xs text-[var(--label-secondary)] leading-relaxed">
                IAM World Memory Championship 2023 (Navi Mumbai). Verified by official medal and arbiters certificate.
              </p>
            </div>
          </div>
        </section>

        {/* Certificates */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--label-tertiary)]">
            Verified Certificates
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {verifiedCertificates.map((cert) => (
              <div
                key={cert.id}
                className="p-4 rounded-2xl bg-[var(--bg-grouped)] border border-[var(--separator)] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <h3 className="text-xs font-bold text-[var(--label-primary)] leading-snug">{cert.title}</h3>
                  <p className="text-[11px] font-mono text-[var(--label-tertiary)] mt-0.5 tabular-nums">
                    {cert.issuer} &middot; {cert.year}
                  </p>
                </div>
                <a
                  href={cert.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[var(--accent)] hover:underline inline-flex items-center gap-1 shrink-0 min-h-[40px] px-1"
                >
                  <span>Record</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Competencies */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--label-tertiary)]">
            Technical Stack
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillCategories.map((category) => (
              <div key={category.id} className="p-4 rounded-2xl bg-[var(--bg-grouped)] border border-[var(--separator)] space-y-2.5">
                <h3 className="text-xs font-display font-bold text-[var(--label-primary)]">{category.title}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--label-secondary)]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Systems */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--label-tertiary)]">
            Flagship Engineering Systems
          </h2>
          <div className="space-y-3">
            {featuredProjects.map((project) => (
              <div key={project.id} className="p-5 rounded-2xl bg-[var(--bg-grouped)] border border-[var(--separator)] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-base text-[var(--label-primary)]">{project.name}</h3>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--accent)]">
                      {project.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono">
                    {project.repositoryUrl && (
                      <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--label-secondary)] hover:text-[var(--label-primary)] inline-flex items-center gap-1">
                        <span>GitHub</span>
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline inline-flex items-center gap-1">
                        <span>Live</span>
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-xs text-[var(--label-secondary)] leading-relaxed">{project.shortDescription}</p>
              </div>
            ))}
          </div>
        </section>
      </DoubleBezel>
    </div>
  );
}

/**
 * GitHubSection: Open Source and GitHub activity summary.
 * Features transparently labelled build-time snapshot + live API refresh,
 * sampled language distribution, and direct repository links.
 */
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, BookOpen, Users, ArrowUpRight, RefreshCw, Clock } from 'lucide-react';
import { Github } from '@/components/icons/SocialIcons';
import { LiquidGlass } from '@/components/glass/LiquidGlass';
import { AnimatedCounter } from '@/components/motion/MotionPrimitives';
import { GitHubLanguageBar } from '@/components/visuals/PictorialWidgets';
import staticActivity from '@/data/github-activity.json';

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#eab308',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#0284c7',
  Go: '#00ADD8',
  Rust: '#dea584',
};

const SPRING = { type: 'spring', stiffness: 280, damping: 28 } as const;

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function GitHubSection() {
  const [user, setUser] = useState<GitHubUser | null>(staticActivity.user);
  const [repos, setRepos] = useState<GitHubRepo[]>(staticActivity.repos as GitHubRepo[]);
  const [dataSource, setDataSource] = useState<'snapshot' | 'live'>('snapshot');

  useEffect(() => {
    let active = true;

    async function revalidateGitHubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/Parthparthu'),
          fetch('https://api.github.com/users/Parthparthu/repos?sort=updated&per_page=8'),
        ]);

        if (!active) return;

        let updated = false;
        if (userRes.ok) {
          const userData = await userRes.json();
          setUser({
            public_repos: userData.public_repos,
            followers: userData.followers,
            following: userData.following,
          });
          updated = true;
        }

        if (reposRes.ok) {
          const reposData = await reposRes.json();
          if (Array.isArray(reposData)) {
            setRepos(reposData.filter((r) => r.name !== 'me').slice(0, 6));
            updated = true;
          }
        }

        if (updated) setDataSource('live');
      } catch {
        // Fall back gracefully to static build-time snapshot
      }
    }

    revalidateGitHubData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      className="py-24 px-4 md:px-8 max-w-6xl mx-auto w-full scroll-mt-24"
      aria-label="GitHub Open Source Activity"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={SPRING}
        >
          <span className="section-label">
            <span aria-hidden="true">#</span>
            Open Source
          </span>
          <h2 className="section-title text-[var(--text-primary)] mt-1">
            GitHub Activity &amp; Repositories
          </h2>
          <p className="section-subtitle mt-2">
            Public repositories across web apps, Python pipelines, and learning archives. Counts reflect public profile data.
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] bg-[var(--bg-secondary)] border border-[var(--separator)] text-[11px] font-mono text-[var(--label-secondary)]">
            <RefreshCw size={12} className={dataSource === 'live' ? 'text-[var(--success)]' : 'text-[var(--accent)]'} aria-hidden="true" />
            <span>
              {dataSource === 'live'
                ? 'Synced with GitHub REST API'
                : `Build Snapshot (${formatShortDate(staticActivity.fetchedAt)})`}
            </span>
          </span>

          <a
            href="https://github.com/Parthparthu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors w-fit min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]"
          >
            <Github size={16} aria-hidden="true" />
            <span>@Parthparthu</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Stats row with explicit scope captions */}
      {user && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            {
              icon: BookOpen,
              label: 'Public Repositories',
              sublabel: 'Includes learning archives & apps',
              value: user.public_repos,
              color: 'var(--accent-primary)',
            },
            {
              icon: Users,
              label: 'Followers',
              sublabel: 'GitHub profile followers',
              value: user.followers,
              color: 'var(--accent-primary)',
            },
            {
              icon: Github,
              label: 'Following',
              sublabel: 'Developers followed',
              value: user.following,
              color: 'var(--text-secondary)',
            },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ ...SPRING, delay: i * 0.06 }}
              >
                <LiquidGlass
                  elevation={2}
                  tint="neutral"
                  radius={22}
                  className="p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs text-[var(--text-secondary)] uppercase tracking-wider font-semibold font-mono">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                      {stat.sublabel}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-2xl md:text-3xl font-bold font-mono text-[var(--text-primary)] tabular-nums">
                      <AnimatedCounter value={stat.value} />
                    </div>
                    <div className="w-9 h-9 rounded-[10px] bg-[var(--bg-grouped)] border border-[var(--separator)] flex items-center justify-center">
                      <Icon size={18} style={{ color: stat.color }} aria-hidden="true" />
                    </div>
                  </div>
                </LiquidGlass>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Accurately labelled Language Breakdown */}
      <GitHubLanguageBar
        repos={repos}
        langColors={LANG_COLORS}
        totalPublicRepos={user?.public_repos}
      />

      {/* Recent repositories grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {repos.map((repo, i) => {
          const langColor = LANG_COLORS[repo.language] || 'var(--accent)';

          return (
            <motion.a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ ...SPRING, delay: i * 0.05 }}
              className="group block"
              aria-label={`Repository ${repo.name} on GitHub`}
            >
              <LiquidGlass
                elevation={2}
                tint="neutral"
                radius={22}
                className="p-5 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors truncate text-sm md:text-base">
                      {repo.name}
                    </h3>
                    <ArrowUpRight size={14} className="text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,transform] flex-shrink-0" aria-hidden="true" />
                  </div>

                  <p className="text-xs text-[var(--text-tertiary)] line-clamp-3 leading-relaxed mb-4">
                    {repo.description || 'Public software engineering repository.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2 font-mono">
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    {repo.language ? (
                      <span className="flex items-center gap-1.5 font-medium text-[var(--label-secondary)]">
                        <span
                          className="w-2.5 h-2.5 rounded-[3px]"
                          style={{ backgroundColor: langColor }}
                          aria-hidden="true"
                        />
                        {repo.language}
                      </span>
                    ) : (
                      <span>Public Repo</span>
                    )}

                    <div className="flex items-center gap-3 tabular-nums text-[11px]">
                      <span className="flex items-center gap-1" title="Stars">
                        <Star size={12} aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1" title="Forks">
                        <GitFork size={12} aria-hidden="true" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] text-[var(--label-quaternary)]">
                    <Clock size={10} aria-hidden="true" />
                    <span>Updated {formatShortDate(repo.updated_at)}</span>
                  </div>
                </div>
              </LiquidGlass>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

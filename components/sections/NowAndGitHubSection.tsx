'use client';

import { useState, useEffect, useMemo } from 'react';
import { ArrowUpRight, GitBranch } from '@phosphor-icons/react';
import CountUp from '@/components/CountUp';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import staticActivity from '@/data/github-activity.json';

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

const ACTIVE_BUILDS = [
  {
    name: 'Oweo',
    stage: 'Active Build',
    flow: 'IndexedDB <-> Firestore Sync',
    summary: 'Adding recurring expense templates and deterministic multi-device reconciliation.',
    url: 'https://github.com/Parthparthu/Oweo',
  },
  {
    name: 'CodeClash AI',
    stage: 'Architecture',
    flow: 'Monaco <-> Match WS <-> Sandbox',
    summary: 'Designing isolated Python evaluation sandbox boundaries and WebSocket match state.',
    url: 'https://github.com/Parthparthu/MVP',
  },
  {
    name: 'DSA & AI/ML Track',
    stage: 'Coursework',
    flow: 'C / Python / NeetCode',
    summary: 'First-year B.Tech CSE (AI/ML) foundations alongside algorithmic problem sets.',
    url: 'https://github.com/Parthparthu',
  },
];

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#FFC900',
  Python: '#10b981',
  JavaScript: '#e5a93c',
  HTML: '#9B9E9A',
};

export function NowAndGitHubSection() {
  const [user, setUser] = useState(staticActivity.user);
  const [repos, setRepos] = useState<GitHubRepo[]>(staticActivity.repos as GitHubRepo[]);
  const [source, setSource] = useState<'snapshot' | 'live'>('snapshot');

  useEffect(() => {
    let active = true;
    async function refresh() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch('https://api.github.com/users/Parthparthu'),
          fetch('https://api.github.com/users/Parthparthu/repos?sort=updated&per_page=8'),
        ]);
        if (!active) return;
        let updated = false;
        if (uRes.ok) {
          const u = await uRes.json();
          setUser({ public_repos: u.public_repos, followers: u.followers, following: u.following });
          updated = true;
        }
        if (rRes.ok) {
          const list = await rRes.json();
          if (Array.isArray(list)) {
            setRepos(list.filter((r) => r.name !== 'me').slice(0, 4));
            updated = true;
          }
        }
        if (updated) setSource('live');
      } catch {
        // Keep static build-time snapshot cleanly
      }
    }
    refresh();
    return () => {
      active = false;
    };
  }, []);

  const languageStats = useMemo(() => {
    const counts: Record<string, number> = {};
    repos.forEach((r) => {
      if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
    });
    const total = Object.values(counts).reduce((acc, n) => acc + n, 0) || 1;
    return Object.entries(counts).map(([lang, count]) => ({
      lang,
      pct: Math.round((count / total) * 100),
      color: LANG_COLORS[lang] || '#80837F',
    }));
  }, [repos]);

  return (
    <section
      id="github"
      aria-label="Active builds and GitHub activity"
      className="py-24 sm:py-32 px-4 sm:px-8 border-t border-[var(--separator)] bg-[var(--bg-grouped)]"
    >
      <div className="max-w-[1400px] mx-auto w-full space-y-12">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-[-0.03em] text-[var(--label-primary)]">
            In Progress &amp; Open Source
          </h2>
          <p className="text-base text-[var(--label-secondary)] leading-relaxed">
            Active engineering tracks alongside public repository activity from GitHub.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Currently Building Ledger */}
          <div className="lg:col-span-5">
            <DoubleBezel outerRadius="xl" innerClassName="divide-y divide-[var(--separator)] overflow-hidden">
              <div className="p-5 sm:p-6 flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--label-tertiary)]">
                  Current Focus
                </span>
                <span className="text-xs font-mono text-[var(--accent)]">2026</span>
              </div>

              {ACTIVE_BUILDS.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-5 sm:p-6 hover:bg-[var(--bg-hover)] transition-colors space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-display font-bold text-[var(--label-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {item.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--bg-grouped)] border border-[var(--separator)] text-[var(--accent)]">
                      {item.stage}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--label-secondary)] leading-relaxed">
                    {item.summary}
                  </p>
                  <div className="text-[11px] font-mono text-[var(--label-tertiary)] pt-1">
                    {item.flow}
                  </div>
                </a>
              ))}
            </DoubleBezel>
          </div>

          {/* Right: GitHub Snapshot + Recent Repositories */}
          <div className="lg:col-span-7">
            <DoubleBezel outerRadius="xl" innerClassName="p-5 sm:p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--separator)]">
                <div className="flex items-center gap-2.5">
                  <GitBranch size={18} className="text-[var(--accent)]" aria-hidden="true" />
                  <span className="font-mono text-sm font-semibold text-[var(--label-primary)]">
                    github.com/Parthparthu
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[var(--bg-grouped)] border border-[var(--separator)] text-[var(--label-tertiary)]">
                  {source === 'live' ? 'Live GitHub API' : 'Build Snapshot'}
                </span>
              </div>

              {/* Stats row with CountUp */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-[14px] bg-[var(--bg-grouped)] border border-[var(--separator)]">
                  <div className="text-2xl font-display font-bold text-[var(--label-primary)] tabular-nums">
                    <CountUp to={user.public_repos} duration={1.1} />
                  </div>
                  <div className="text-[11px] font-mono text-[var(--label-tertiary)] mt-0.5">
                    Public Repos
                  </div>
                </div>
                <div className="p-3.5 rounded-[14px] bg-[var(--bg-grouped)] border border-[var(--separator)]">
                  <div className="text-2xl font-display font-bold text-[var(--label-primary)] tabular-nums">
                    <CountUp to={user.followers} duration={1.1} />
                  </div>
                  <div className="text-[11px] font-mono text-[var(--label-tertiary)] mt-0.5">
                    Followers
                  </div>
                </div>
                <div className="p-3.5 rounded-[14px] bg-[var(--bg-grouped)] border border-[var(--separator)]">
                  <div className="text-2xl font-display font-bold text-[var(--label-primary)] tabular-nums">
                    <CountUp to={user.following} duration={1.1} />
                  </div>
                  <div className="text-[11px] font-mono text-[var(--label-tertiary)] mt-0.5">
                    Following
                  </div>
                </div>
              </div>

              {/* Language bar */}
              <div className="space-y-2">
                <div className="h-2 w-full rounded-full overflow-hidden flex bg-[var(--bg-grouped)]">
                  {languageStats.map((s) => (
                    <div
                      key={s.lang}
                      style={{ width: `${s.pct}%`, backgroundColor: s.color }}
                      title={`${s.lang}: ${s.pct}%`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-[var(--label-secondary)]">
                  {languageStats.map((s) => (
                    <span key={s.lang} className="inline-flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: s.color }}
                        aria-hidden="true"
                      />
                      <span>{s.lang}</span>
                      <span className="text-[var(--label-tertiary)] tabular-nums">{s.pct}%</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Recent Repositories */}
              <div className="divide-y divide-[var(--separator)] border-t border-[var(--separator)]">
                {repos.slice(0, 4).map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 py-3.5 hover:bg-[var(--bg-hover)] px-2 -mx-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-display font-bold text-[var(--label-primary)] group-hover:text-[var(--accent)] transition-colors">
                          {repo.name}
                        </span>
                        {repo.language && (
                          <span className="text-[11px] font-mono text-[var(--label-tertiary)]">
                            {repo.language}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--label-secondary)] line-clamp-1">
                        {repo.description || 'Public software repository on GitHub.'}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 mt-1 text-[var(--label-quaternary)] group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </DoubleBezel>
          </div>
        </div>
      </div>
    </section>
  );
}

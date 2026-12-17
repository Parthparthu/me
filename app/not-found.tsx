'use client';

import { useEffect } from 'react';
import { House, Folders } from '@phosphor-icons/react';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { ActionPill } from '@/components/ui/ActionPill';

export default function NotFound() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (!path.endsWith('/') && !path.includes('.')) {
        window.location.replace(`${path}/` + window.location.search + window.location.hash);
      }
    }
  }, []);

  return (
    <div className="min-h-[80dvh] flex items-center justify-center px-4 pt-24">
      <div className="w-full max-w-lg">
        <DoubleBezel outerRadius="xl" innerClassName="p-8 sm:p-10 text-center flex flex-col items-center gap-5">
          <span className="text-6xl font-display font-bold font-mono tracking-tighter text-[var(--accent)] tabular-nums">
            404
          </span>
          <h1 className="text-2xl font-display font-bold text-[var(--label-primary)]">
            Page Not Found
          </h1>
          <p className="text-sm text-[var(--label-secondary)] leading-relaxed max-w-sm">
            The requested route does not exist or has moved. Return home or browse the project archive.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <ActionPill href="/" icon={<House size={15} weight="bold" />}>
              Return Home
            </ActionPill>
            <ActionPill href="/projects" variant="secondary" icon={<Folders size={15} />}>
              All Projects
            </ActionPill>
          </div>
        </DoubleBezel>
      </div>
    </div>
  );
}

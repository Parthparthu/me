'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkle } from '@phosphor-icons/react';
import SculptureHero from '@/components/ui/liquid-sculpture-hero';
import { AwardBadge } from '@/components/ui/award-badge';
import Magnet from '@/components/Magnet';
import SplitText from '@/components/SplitText';
import CountUp from '@/components/CountUp';
import { useTheme } from '@/components/ui/ThemeProvider';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { ActionPill } from '@/components/ui/ActionPill';
import { cn } from '@/lib/utils';

const DEMO_TABS = [
  { id: 'sculpture', label: 'WebGL2 Particle Sculpture' },
  { id: 'react-bits', label: 'React Bits Motion' },
  { id: 'badge', label: '3D Award Badge' },
] as const;

export default function DemosPage() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<(typeof DEMO_TABS)[number]['id']>('sculpture');
  const [countKey, setCountKey] = useState(0);

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-8 max-w-[1400px] mx-auto w-full space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--separator)]">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--label-secondary)] hover:text-[var(--label-primary)] min-h-[44px]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="text-[var(--separator-strong)]">/</span>
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
            Interactive Lab
          </span>
        </div>

        <div className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-[var(--bg-grouped)] border border-[var(--separator)] w-fit">
          {DEMO_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-medium min-h-[38px] transition-colors',
                activeTab === tab.id
                  ? 'bg-[var(--accent-vivid)] text-[#08090B] font-semibold'
                  : 'text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'sculpture' && (
        <DoubleBezel outerRadius="xl" innerClassName="overflow-hidden relative min-h-[70dvh]">
          <div className="absolute top-4 left-4 z-30 pointer-events-none px-3.5 py-2 rounded-full bg-[var(--bg-secondary)]/88 border border-[var(--separator)] text-xs text-[var(--label-secondary)] flex items-center gap-2">
            <Sparkle size={14} className="text-[var(--accent)]" aria-hidden="true" />
            <span>Move pointer across the GPGPU particle field</span>
          </div>
          <SculptureHero
            showNav={false}
            theme={theme}
            background={theme === 'dark' ? '#08090B' : '#F5F3EF'}
            darkBackground="#08090B"
            textColor={theme === 'dark' ? '#F5F3EF' : '#08090B'}
            accentColor={theme === 'dark' ? '#FFC900' : '#8A6500'}
            eyebrow="Interactive WebGL2 GPGPU Simulation"
            headline={'Particles in\nmotion.'}
            headlineAccent="in motion."
            body="GPU-accelerated particle simulation isolated in the interactive lab so the main portfolio stays ultra-fast."
            primaryCta={{ label: 'Explore Projects', href: '/projects' }}
            secondaryCta={{ label: 'Back Home', href: '/' }}
            height="70dvh"
          />
        </DoubleBezel>
      )}

      {activeTab === 'react-bits' && (
        <div className="grid md:grid-cols-2 gap-6">
          <DoubleBezel outerRadius="xl" innerClassName="p-8 space-y-6">
            <span className="text-xs font-mono text-[var(--accent)]">GSAP SplitText + Magnet</span>
            <SplitText
              key={countKey}
              text="Precision kinetic typography."
              tag="h2"
              trigger="load"
              effect="rise"
              textAlign="left"
              className="text-3xl font-display font-bold text-[var(--label-primary)]"
            />
            <div className="pt-2">
              <Magnet padding={60} magnetStrength={3.5}>
                <ActionPill onClick={() => setCountKey((k) => k + 1)}>
                  Replay Entrance
                </ActionPill>
              </Magnet>
            </div>
          </DoubleBezel>

          <DoubleBezel outerRadius="xl" innerClassName="p-8 space-y-6">
            <span className="text-xs font-mono text-[var(--accent)]">Motion CountUp Roll</span>
            <div className="text-5xl font-display font-bold text-[var(--label-primary)] tabular-nums">
              <CountUp key={countKey} to={2026} from={2019} duration={1.4} mode="roll" />
            </div>
            <p className="text-sm text-[var(--label-secondary)]">
              Hardware-accelerated odometer digit roll with tabular alignment and reduced-motion support.
            </p>
          </DoubleBezel>
        </div>
      )}

      {activeTab === 'badge' && (
        <DoubleBezel outerRadius="xl" innerClassName="p-10 flex flex-col items-center justify-center gap-6 min-h-[50dvh]">
          <p className="text-sm text-[var(--label-secondary)] text-center max-w-md">
            Interactive 3D mouse-tilt credential badge honoring the IAM World Memory Championship 2023 Bronze Medal.
          </p>
          <AwardBadge
            type="wmc-medal"
            place={3}
            customTitle="World Memory Champ"
            customOrganization="IAM CHAMPIONSHIP"
            link="/#achievements"
          />
        </DoubleBezel>
      )}
    </div>
  );
}

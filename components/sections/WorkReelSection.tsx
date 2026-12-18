'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getAssetPath } from '@/lib/utils';

interface ReelTile {
  src: string;
  alt: string;
  title: string;
  slug: string;
}

const ROW_1: ReelTile[] = [
  { src: '/projects/numora.png', alt: 'Numora PWA interface', title: 'Numora', slug: 'numora' },
  { src: '/projects/oweo.png', alt: 'Oweo offline-first expense tracker', title: 'Oweo', slug: 'oweo' },
  { src: '/projects/insidertracker.svg', alt: 'InsiderTracker SEC EDGAR pipeline', title: 'InsiderTracker', slug: 'insidertracker' },
  { src: '/projects/bilingsystem.svg', alt: 'BilingSystem SQLite billing schematic', title: 'BilingSystem', slug: 'bilingsystem' },
  { src: '/projects/stockscreener.svg', alt: 'StockScreener WebSocket scanner', title: 'StockScreener', slug: 'stockscreener' },
];

const ROW_2: ReelTile[] = [
  { src: '/projects/codeclash-ai.svg', alt: 'CodeClash AI arena schematic', title: 'CodeClash AI', slug: 'codeclash-ai' },
  { src: '/projects/breakoutscanner.svg', alt: 'BreakoutScanner 3D Three.js canvas', title: 'BreakoutScanner', slug: 'breakoutscanner' },
  { src: '/projects/aura-ecommerce.svg', alt: 'AURA Next.js 15 storefront schematic', title: 'AURA E-Commerce', slug: 'aura-ecommerce' },
  { src: '/projects/dentist.svg', alt: 'Apex Dental Clinic portal schematic', title: 'Dentist Portal', slug: 'dentist' },
  { src: '/projects/countdown.png', alt: 'Birthday Countdown live timer', title: 'Countdown', slug: 'countdown' },
];

/**
 * WorkReelSection: Scroll-driven opposing dual-row showreel adapted from MotionSites scroll technique.
 * Uses tripled tracks anchored at -33.333% and passive scroll listener with reduced-motion fallback.
 */
export function WorkReelSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const row1 = row1Ref.current;
    const row2 = row2Ref.current;
    if (!section || !row1 || !row2) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      row1.style.transform = 'translate3d(-33.333%, 0, 0)';
      row2.style.transform = 'translate3d(-33.333%, 0, 0)';
      return;
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = section.getBoundingClientRect();
      const offset = (window.innerHeight - rect.top) * 0.24;
      row1.style.transform = `translate3d(calc(-33.333% + ${offset.toFixed(1)}px), 0, 0)`;
      row2.style.transform = `translate3d(calc(-33.333% - ${offset.toFixed(1)}px), 0, 0)`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Project showcase reel"
      className="py-12 sm:py-16 border-t border-[var(--separator)] overflow-hidden bg-[var(--bg-grouped)]"
    >
      <div className="space-y-3">
        {/* Row 1: Moves RIGHT on vertical scroll */}
        <div
          ref={row1Ref}
          className="flex gap-3 w-max will-change-transform"
          style={{ transform: 'translate3d(-33.333%, 0, 0)' }}
        >
          {[0, 1, 2].map((dupIdx) =>
            ROW_1.map((tile, idx) => (
              <Link
                key={`r1-${dupIdx}-${idx}`}
                href={`/projects/${tile.slug}`}
                tabIndex={dupIdx === 1 ? undefined : -1}
                aria-hidden={dupIdx !== 1 ? true : undefined}
                className="group relative w-[250px] sm:w-[360px] h-[160px] sm:h-[225px] shrink-0 rounded-2xl overflow-hidden border border-[var(--separator)] bg-[#08090B]"
              >
                <Image
                  src={getAssetPath(tile.src)}
                  alt={dupIdx === 1 ? tile.alt : ''}
                  fill
                  sizes="(max-width: 640px) 250px, 360px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-center justify-between">
                  <span className="text-xs font-mono text-[#F5F3EF]">{tile.title}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFC900]" aria-hidden="true" />
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Row 2: Moves LEFT on vertical scroll */}
        <div
          ref={row2Ref}
          className="flex gap-3 w-max will-change-transform"
          style={{ transform: 'translate3d(-33.333%, 0, 0)' }}
        >
          {[0, 1, 2].map((dupIdx) =>
            ROW_2.map((tile, idx) => (
              <Link
                key={`r2-${dupIdx}-${idx}`}
                href={`/projects/${tile.slug}`}
                tabIndex={dupIdx === 1 ? undefined : -1}
                aria-hidden={dupIdx !== 1 ? true : undefined}
                className="group relative w-[250px] sm:w-[360px] h-[160px] sm:h-[225px] shrink-0 rounded-2xl overflow-hidden border border-[var(--separator)] bg-[#08090B]"
              >
                <Image
                  src={getAssetPath(tile.src)}
                  alt={dupIdx === 1 ? tile.alt : ''}
                  fill
                  sizes="(max-width: 640px) 250px, 360px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-center justify-between">
                  <span className="text-xs font-mono text-[#F5F3EF]">{tile.title}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFC900]" aria-hidden="true" />
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

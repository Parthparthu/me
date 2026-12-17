'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Trophy, ArrowUpRight, MagnifyingGlassPlus, X } from '@phosphor-icons/react';
import { achievements, verifiedCertificates, type VerifiedCertificate } from '@/data/achievements';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { ActionPill } from '@/components/ui/ActionPill';
import { cn, getAssetPath } from '@/lib/utils';

type CertFilter = 'All' | 'Competition' | 'Certification' | 'Academic';
const CERT_FILTERS: CertFilter[] = ['All', 'Competition', 'Certification', 'Academic'];
const EASE_STUDIO = [0.32, 0.72, 0, 1] as const;

export function AchievementsSection() {
  const featured = achievements.find((a) => a.highlight) || achievements[0];
  const [certFilter, setCertFilter] = useState<CertFilter>('All');
  const [activeCert, setActiveCert] = useState<VerifiedCertificate | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const filteredCerts = useMemo(() => {
    if (certFilter === 'All') return verifiedCertificates;
    return verifiedCertificates.filter((c) => c.category === certFilter);
  }, [certFilter]);

  useEffect(() => {
    if (!activeCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const t = setTimeout(() => closeRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      clearTimeout(t);
    };
  }, [activeCert]);

  return (
    <section
      id="achievements"
      aria-label="Achievements and verified credentials"
      className="py-24 sm:py-32 px-4 sm:px-8 border-t border-[var(--separator)]"
    >
      <div className="max-w-[1400px] mx-auto w-full space-y-14">
        {/* Stacked Header */}
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-[-0.03em] text-[var(--label-primary)]">
            Recognition &amp; Verified Credentials
          </h2>
          <p className="text-base text-[var(--label-secondary)] leading-relaxed">
            Competitive memory honors and documented engineering certifications backed by verifiable records.
          </p>
        </div>

        {/* WMC 2023 Bronze Medal Spotlight */}
        <DoubleBezel outerRadius="xl" innerClassName="p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
                  <div className="relative aspect-[4/3] w-full rounded-[16px] overflow-hidden border border-[var(--separator)] bg-[#08090B]">
                <Image
                  src={getAssetPath('/certificates/wmc-2023-bronze-medal.jpg')}
                  alt="IAM World Memory Championship 2023 Bronze Medal and Top Amateur Certificate"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-subtle)] border border-[var(--accent-border)] text-xs font-mono text-[var(--accent)]">
                <Trophy size={14} weight="fill" aria-hidden="true" />
                <span>{featured.year} &middot; {featured.category}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-[var(--label-primary)]">
                {featured.title}
              </h3>

              <p className="text-sm sm:text-base text-[var(--label-secondary)] leading-relaxed max-w-[60ch]">
                {featured.description}
              </p>

              {featured.details && (
                <p className="text-xs font-mono text-[var(--label-tertiary)] leading-relaxed pt-3 border-t border-[var(--separator)]">
                  {featured.details}
                </p>
              )}
            </div>
          </div>
        </DoubleBezel>

        {/* Filterable Certificate Gallery */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-xl font-display font-bold text-[var(--label-primary)]">
              Documented Certificates ({filteredCerts.length})
            </h3>

            <div
              role="tablist"
              aria-label="Filter certificates by category"
              className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-[var(--bg-grouped)] border border-[var(--separator)] w-fit"
            >
              {CERT_FILTERS.map((filter) => {
                const active = certFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCertFilter(filter)}
                    className={cn(
                      'relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors min-h-[38px]',
                      active
                        ? 'text-[#08090B] font-semibold'
                        : 'text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="cert-filter-pill"
                        className="absolute inset-0 rounded-full bg-[var(--accent-vivid)]"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCerts.map((cert) => (
              <DoubleBezel
                key={cert.id}
                as="article"
                outerRadius="lg"
                innerClassName="p-4 flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`Inspect ${cert.title}`}
                    className="relative block w-full aspect-[16/10] rounded-[12px] overflow-hidden border border-[var(--separator)] bg-[#08090B] text-left"
                  >
                    <Image
                      src={cert.imagePreview}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-[#08090B]/80 border border-white/15 text-white flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                      <MagnifyingGlassPlus size={15} aria-hidden="true" />
                    </span>
                  </button>

                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--label-tertiary)] mb-1">
                      <span>{cert.category}</span>
                      <span className="tabular-nums text-[var(--accent)]">{cert.year}</span>
                    </div>
                    <h4 className="text-base font-display font-bold text-[var(--label-primary)] leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-[var(--label-secondary)] mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--separator)] flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="font-medium text-[var(--label-primary)] hover:text-[var(--accent)] transition-colors min-h-[40px] px-1"
                  >
                    Preview Record
                  </button>
                  <a
                    href={cert.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[var(--accent)] hover:underline min-h-[40px] px-1"
                  >
                    <span>Source</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </DoubleBezel>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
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
              <div className="rounded-[22px] bg-[var(--bg-secondary)] border border-[var(--separator)] p-6 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-[var(--accent)]">
                      {activeCert.issuer} &middot; {activeCert.year}
                    </span>
                    <h3 className="text-xl font-display font-bold text-[var(--label-primary)] mt-1">
                      {activeCert.title}
                    </h3>
                  </div>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close certificate preview"
                    className="w-11 h-11 rounded-full border border-[var(--separator)] bg-[var(--bg-grouped)] inline-flex items-center justify-center text-[var(--label-secondary)] hover:text-[var(--label-primary)]"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <div className="relative w-full aspect-[4/3] rounded-[16px] overflow-hidden border border-[var(--separator)] bg-[#16171A]">
                  <Image
                    src={activeCert.imagePreview}
                    alt={activeCert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 680px"
                    className="object-contain"
                  />
                </div>

                <p className="text-sm text-[var(--label-secondary)] leading-relaxed">
                  {activeCert.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--separator)]">
                  <span className="text-xs font-mono text-[var(--label-tertiary)]">
                    Recipient: {activeCert.recipient}
                  </span>
                  <ActionPill href={activeCert.documentUrl} external>
                    Open Original Document
                  </ActionPill>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

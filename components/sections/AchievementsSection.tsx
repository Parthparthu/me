'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { AwardBadge } from '@/components/ui/award-badge';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy,
  GraduationCap,
  Medal,
  Star,
  Brain,
  ExternalLink,
  X,
  FileCheck,
  Award,
  type LucideIcon,
} from 'lucide-react';
import { Github } from '@/components/icons/SocialIcons';
import { achievements, verifiedCertificates, type VerifiedCertificate } from '@/data/achievements';
import { LiquidGlass } from '@/components/glass/LiquidGlass';
import { ParallaxCard, ParallaxImage } from '@/components/parallax';
import { cn, getAssetPath } from '@/lib/utils';
import { POINTER_REACTIVE_3D } from '@/lib/config';

const ICON_MAP: Record<string, LucideIcon> = {
  Trophy,
  GraduationCap,
  Github,
  Medal,
  Star,
};

const SPRING = { type: 'spring', stiffness: 280, damping: 28 } as const;

type CertFilter = 'All' | 'Competition' | 'Certification' | 'Academic';
const CERT_FILTERS: CertFilter[] = ['All', 'Competition', 'Certification', 'Academic'];

export function AchievementsSection() {
  const featured = achievements.find((a) => a.highlight) || achievements[0];
  const secondary = achievements.filter((a) => a.id !== featured?.id);

  const [certFilter, setCertFilter] = useState<CertFilter>('All');
  const [activeModal, setActiveModal] = useState<VerifiedCertificate | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const filteredCerts = useMemo(() => {
    if (certFilter === 'All') return verifiedCertificates;
    return verifiedCertificates.filter((c) => c.category === certFilter);
  }, [certFilter]);

  const openModal = (cert: VerifiedCertificate, e?: React.MouseEvent<HTMLElement>) => {
    if (e?.currentTarget) {
      triggerRef.current = e.currentTarget;
    }
    setActiveModal(cert);
  };

  const closeModal = useCallback(() => {
    setActiveModal(null);
    setTimeout(() => {
      triggerRef.current?.focus();
    }, 50);
  }, []);

  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    setTimeout(() => {
      modalCloseBtnRef.current?.focus();
    }, 60);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, closeModal]);

  return (
    <section
      id="achievements"
      className="py-24 px-4 md:px-8 max-w-6xl mx-auto w-full scroll-mt-24"
      aria-label="Achievements and Recognition"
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
          Recognition
        </span>
        <h2 className="section-title text-[var(--text-primary)] mt-1">
          Visual Certificates &amp; Honours
        </h2>
        <p className="section-subtitle mt-2">
          Competitive distinctions and certified credentials substantiated by archived photographs and original documents.
        </p>
      </motion.div>

      {/* Featured: World Memory Championship Bronze Medal with Evidence Photo */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={SPRING}
          className="mb-8"
        >
          <LiquidGlass
            elevation={4}
            tint="amber"
            radius={26}
            dynamicLight={POINTER_REACTIVE_3D}
            className="p-6 md:p-8 relative overflow-hidden border border-[var(--separator)]"
          >
            <div className="relative z-10 flex flex-col lg:flex-row gap-7 items-start lg:items-center">
              <div className="w-full lg:w-80 flex-shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    const wmcCert = verifiedCertificates.find((c) => c.id === 'wmc-2023');
                    if (wmcCert) openModal(wmcCert, e);
                  }}
                  className="group relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-[var(--accent-amber-border)] bg-black/40 block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] min-h-[44px]"
                  aria-label="View World Memory Championship Bronze Medal certificate photograph"
                >
                  <Image
                    src={getAssetPath(featured.image || '/certificates/wmc-2023-bronze-medal.jpg')}
                    alt="World Memory Championship 2023 Bronze Medal and Top Amateur Certificate photograph"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                    <span className="text-xs font-mono font-medium text-[var(--accent-amber)] flex items-center gap-1.5">
                      <FileCheck size={14} aria-hidden="true" />
                      <span>Inspect Official Photograph</span>
                    </span>
                  </div>
                </button>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[6px] text-xs font-mono font-semibold bg-[var(--accent-amber-subtle)] border border-[var(--accent-amber-border)] text-[var(--accent-amber)]">
                    <Award size={13} aria-hidden="true" />
                    <span>Competitive Honour</span>
                  </span>
                  <span className="text-xs font-mono font-bold text-[var(--text-muted)] tabular-nums">
                    {featured.year}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-display font-bold text-[var(--text-primary)] mb-2 leading-tight">
                  {featured.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                  {featured.description}
                </p>

                {featured.details && (
                  <div className="p-3.5 rounded-[12px] bg-[var(--bg-secondary)] border border-[var(--accent-amber-border)] text-xs font-mono text-[var(--text-secondary)] flex items-start gap-2.5">
                    <Brain size={16} className="text-[var(--accent-amber)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{featured.details}</span>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <AwardBadge
                    type="wmc-medal"
                    place={3}
                    customTitle="World Memory Champ"
                    customOrganization="IAM WORLD CHAMPIONSHIP"
                    link="/#achievements"
                    onClick={(e) => {
                      e.preventDefault();
                      const wmcCert = verifiedCertificates.find((c) => c.id === 'wmc-2023');
                      if (wmcCert) openModal(wmcCert, e);
                    }}
                  />
                  <AwardBadge
                    type="logic-championship"
                    place={1}
                    customTitle="Logic Champion"
                    customOrganization="WHITEHAT JR"
                    link="/#achievements"
                    onClick={(e) => {
                      e.preventDefault();
                      const logicCert = verifiedCertificates.find((c) => c.id === 'logic-coding-champ');
                      if (logicCert) openModal(logicCert, e);
                    }}
                  />
                </div>
              </div>
            </div>
          </LiquidGlass>
        </motion.div>
      )}

      {/* Secondary recognition cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        {secondary.map((achievement, index) => {
          const Icon = ICON_MAP[achievement.icon] || Star;

          return (
            <ParallaxCard key={achievement.id} index={index} className="h-full">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ ...SPRING, delay: index * 0.06 }}
                className="h-full"
              >
                <LiquidGlass
                  elevation={2}
                  tint="neutral"
                  radius={22}
                  dynamicLight={POINTER_REACTIVE_3D}
                  className="h-full p-5 flex items-start gap-4 border border-[var(--separator)]"
                >
                  <div className="p-2.5 rounded-[12px] bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--accent)] flex-shrink-0">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-base font-bold text-[var(--text-primary)] leading-tight">
                        {achievement.title}
                      </h4>
                      <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                        {achievement.year}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </LiquidGlass>
              </motion.div>
            </ParallaxCard>
          );
        })}
      </div>

      {/* Visual Certificate Gallery (All 7 Verified Documents Accessible Up Front) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={SPRING}
        className="space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--separator)] pb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
              Verified Certificate Gallery ({verifiedCertificates.length})
            </h3>
            <p className="text-xs text-[var(--text-muted)] mt-1 font-mono">
              Click any credential card to inspect the archived image or open the original PDF/photo.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter certificates by category">
            {CERT_FILTERS.map((cat) => {
              const count =
                cat === 'All'
                  ? verifiedCertificates.length
                  : verifiedCertificates.filter((c) => c.category === cat).length;
              const isSelected = certFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCertFilter(cat)}
                  aria-pressed={isSelected}
                  className={cn(
                    'px-3.5 py-2 rounded-[10px] text-xs font-mono border transition-colors min-h-[44px] min-w-[44px]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]',
                    isSelected
                      ? 'bg-[var(--accent-subtle)] border-[var(--accent-border)] text-[var(--accent)] font-semibold'
                      : 'bg-[var(--bg-secondary)] border-[var(--separator)] text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
                  )}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCerts.map((cert, index) => (
            <ParallaxCard key={cert.id} index={index} className="h-full">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ ...SPRING, delay: index * 0.04 }}
                className="h-full"
              >
                <LiquidGlass
                  elevation={2}
                  tint={cert.id === 'wmc-2023' ? 'amber' : 'neutral'}
                  radius={18}
                  dynamicLight={POINTER_REACTIVE_3D}
                  className="p-4 flex flex-col justify-between group hover:border-[var(--accent-border)] transition-[border-color] duration-[var(--dur-base)] border border-[var(--separator)] h-full"
                >
                  <div>
                    <button
                      type="button"
                      onClick={(e) => openModal(cert, e)}
                      className="relative w-full aspect-[16/10] rounded-[12px] overflow-hidden bg-[var(--bg-secondary)] border border-[var(--separator)] mb-3.5 block group-hover:border-[var(--accent-border)] transition-[border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] min-h-[44px]"
                      aria-label={`View full certificate: ${cert.title}`}
                    >
                      <ParallaxImage containerClassName="w-full h-full relative overflow-hidden">
                        <Image
                          src={getAssetPath(cert.imagePreview)}
                          alt={cert.title}
                          fill
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-200"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      </ParallaxImage>
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-[6px] text-[10px] font-mono bg-black/75 text-white border border-white/15">
                        {cert.category}
                      </span>
                    </button>

                    <div className="flex items-center justify-between gap-2 mb-1.5 font-mono text-[11px]">
                      <span className="text-[var(--accent)] font-medium truncate">
                        {cert.issuer}
                      </span>
                      <span className="text-[var(--text-muted)] tabular-nums shrink-0">
                        {cert.year}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-[var(--text-primary)] leading-snug mb-1.5 font-sans">
                      {cert.title}
                    </h4>

                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3 line-clamp-2">
                      {cert.description}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[var(--separator)] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => openModal(cert, e)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline min-h-[44px] min-w-[44px] px-2.5 py-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                    >
                      <FileCheck size={14} aria-hidden="true" />
                      <span>Inspect</span>
                    </button>

                    <a
                      href={getAssetPath(cert.documentUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors min-h-[44px] min-w-[44px] px-2.5 py-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                      aria-label={`Open original document for ${cert.title}`}
                    >
                      <span>Source File</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                </LiquidGlass>
              </motion.div>
            </ParallaxCard>
          ))}
        </div>
      </motion.div>

      {/* Accessible Document Preview Lightbox Modal */}
      <AnimatePresence>
        {activeModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeModal.title}
            className="fixed inset-0 z-[500] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              style={{ overscrollBehavior: 'contain' }}
              className="relative max-w-3xl w-full max-h-[90vh] bg-[var(--bg-elevated)] border border-[var(--separator)] rounded-[14px] shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--separator)] bg-[var(--bg-secondary)]">
                <div>
                  <h4 className="text-base font-bold text-[var(--text-primary)] font-sans">
                    {activeModal.title}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] font-mono">
                    {activeModal.issuer} &middot; {activeModal.year}
                  </p>
                </div>

                <button
                  ref={modalCloseBtnRef}
                  type="button"
                  onClick={closeModal}
                  className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] rounded-lg min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  aria-label="Close document modal"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-black/60">
                <div className="relative w-full max-h-[65vh] min-h-[300px] flex items-center justify-center">
                  <Image
                    src={getAssetPath(activeModal.imagePreview)}
                    alt={activeModal.title}
                    width={1000}
                    height={800}
                    className="max-h-[65vh] w-auto object-contain rounded-md shadow-lg"
                  />
                </div>
              </div>

              <div className="px-6 py-3.5 border-t border-[var(--separator)] bg-[var(--bg-secondary)] flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                <span className="text-[var(--text-secondary)]">
                  Awarded to <strong className="text-[var(--text-primary)] font-sans">{activeModal.recipient}</strong>
                </span>

                <div className="flex items-center gap-3">
                  <a
                    href={getAssetPath(activeModal.documentUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--bg-primary)] font-semibold hover:bg-[var(--accent-hover)] transition-colors min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    <span>Open Original Document</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

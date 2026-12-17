/**
 * HeroSection: Clear, direct introduction with Apple-style restrained surfaces.
 * States plainly who I am, what I do, and what I am looking for.
 * Integrates the interactive Liquid Sculpture in visual-only mode in place of the old 3D crystal.
 */
'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { GlassButton } from '@/components/glass/GlassVariants';
import { SculptureHero } from '@/components/ui/liquid-sculpture-hero';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { useScrollStore } from '@/store/useScrollStore';
import { PARALLAX_CONFIG } from '@/lib/parallax-config';
import { ScrollCue, EASE_EXPO, SPRING_SNAPPY } from '@/components/motion/MotionPrimitives';
import { BlurText } from '@/components/motion/BlurText';
import Magnet from '@/components/Magnet';
import { HeroVisualStats } from '@/components/visuals/PictorialWidgets';
import { cn, getRouteUrl } from '@/lib/utils';

const heroStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.04,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_EXPO },
  },
};

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { theme } = useTheme();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Layer 1: Atmosphere / far radial glow (0.18x scroll rate)
  const bgRate = shouldReduceMotion ? 0 : PARALLAX_CONFIG.hero.layer1FarBg.rate;
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 160 * bgRate]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.85, 0.15]);

  // Layer 2: Midground geometric contours & coordinate nodes (0.35x scroll rate)
  const midRate = shouldReduceMotion ? 0 : PARALLAX_CONFIG.hero.layer2MidField.rate;
  const midY = useTransform(scrollYProgress, [0, 1], [0, 180 * midRate]);
  const midOpacity = useTransform(scrollYProgress, [0, 0.7], [0.65, 0.1]);

  // Layer 3: Liquid Sculpture Visual (0.38x scroll rate, replaces the old 3D crystal)
  const sculptureRate = shouldReduceMotion ? 0 : 0.38;
  const sculptureY = useTransform(scrollYProgress, [0, 1], [0, 160 * sculptureRate]);
  const sculptureOpacity = useTransform(scrollYProgress, [0, 0.5, 0.8], [1, 0.7, 0]);

  // Layer 4: Foreground typography, badges & actions (0.88x scroll rate with exit scale)
  const fgRate = shouldReduceMotion ? 0 : PARALLAX_CONFIG.hero.layer4Foreground.rate;
  const fgY = useTransform(scrollYProgress, [0, 1], [0, 90 * fgRate]);
  const fgOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.85, 0]);
  const fgScale = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    [1, 1, shouldReduceMotion ? 1 : (PARALLAX_CONFIG.hero.layer4Foreground.exitScaleMin || 0.96)]
  );

  const { scrollTo } = useSmoothScroll();

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full min-h-[90dvh] flex flex-col items-center justify-center overflow-hidden pt-24 sm:pt-28 pb-28 sm:pb-16"
      aria-label="Hero introduction"
    >
      {/* Parallax Layer 1: Far Atmosphere Radial Glow (0.18x) */}
      <motion.div
        style={{
          y: bgY,
          opacity: bgOpacity,
          willChange: shouldReduceMotion ? 'auto' : 'transform',
        }}
        className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="w-[580px] h-[580px] rounded-full blur-[110px] opacity-40 dark:opacity-30 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(255, 201, 40, 0.16) 0%, rgba(28, 29, 32, 0.08) 60%, transparent 80%)',
          }}
        />
      </motion.div>

      {/* Parallax Layer 2: Mid Field Geometric Contours & Coordinates (0.35x) */}
      <motion.div
        style={{
          y: midY,
          opacity: midOpacity,
          willChange: shouldReduceMotion ? 'auto' : 'transform',
        }}
        className="absolute inset-0 pointer-events-none z-0 flex items-center justify-between px-6 sm:px-12 max-w-6xl mx-auto"
        aria-hidden="true"
      >
        <div className="hidden lg:flex flex-col gap-1.5 font-mono text-[10px] text-[var(--label-quaternary)] tracking-widest opacity-60">
          <span>SYSTEM: ONLINE</span>
          <span>DISCIPLINE: MEMORY &amp; CODING</span>
        </div>
        {/* Subtle curved geometric contour accent */}
        <svg
          viewBox="0 0 600 600"
          className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] opacity-20 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M80,300 C80,140 200,80 300,80 C440,80 520,180 520,300 C520,440 400,520 300,520 C160,520 80,420 80,300 Z"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <ellipse cx="300" cy="300" rx="260" ry="170" transform="rotate(-18 300 300)" fill="none" stroke="var(--separator-strong)" strokeWidth="1" />
        </svg>
        <div className="hidden lg:flex flex-col gap-1.5 font-mono text-[10px] text-[var(--label-quaternary)] tracking-widest opacity-60 text-right">
          <span>VIEWPORT: RESPONSIVE</span>
          <span>SPECIALIZATION: CSE (AI/ML)</span>
        </div>
      </motion.div>

      {/* Parallax Layer 3: Interactive Liquid Sculpture Visual (Replacing old 3D crystal) */}
      <motion.div
        style={{
          y: sculptureY,
          opacity: sculptureOpacity,
          willChange: shouldReduceMotion ? 'auto' : 'transform',
        }}
        className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <SculptureHero
          visualOnly
          eventTargetRef={containerRef}
          theme={theme}
          background={theme === 'dark' ? '#1C1D20' : '#F2F4F1'}
          darkBackground="#1C1D20"
          textColor={theme === 'dark' ? '#F2F4F1' : '#1C1D20'}
          accentColor={theme === 'dark' ? '#FFC928' : '#946600'}
          sculptureScale={0.92}
          mobileSculptureScale={0.82}
          ambient={true}
          ambientIntensity={0.5}
          speed={0.8}
          liquid={1.1}
          turbulence={0.9}
          className="w-full h-full"
        />
      </motion.div>

      {/* Parallax Layer 4: Foreground Typography & Actions (0.88x with exit scale) */}
      <motion.div
        style={{
          y: fgY,
          opacity: fgOpacity,
          scale: fgScale,
          willChange: shouldReduceMotion ? 'auto' : 'transform',
        }}
        className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto w-full pointer-events-none"
      >
        {/* Subtle radial readability scrim tapering cleanly to transparent before edges */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-24 -inset-y-12 pointer-events-none -z-10"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(ellipse 52% 48% at 50% 48%, rgba(28, 29, 32, 0.78) 0%, rgba(28, 29, 32, 0.36) 48%, transparent 78%)'
                : 'radial-gradient(ellipse 54% 50% at 50% 48%, rgba(242, 244, 241, 0.90) 0%, rgba(242, 244, 241, 0.56) 50%, transparent 78%)',
          }}
        />
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Status badge: 10px radius crisp surface */}
          <motion.div variants={heroItem} className="pointer-events-auto">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-[10px] bg-[var(--bg-secondary)] border border-[var(--success-border)] shadow-[var(--shadow-sm)]">
              <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: 'var(--success)' }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: 'var(--success)' }}
                />
              </span>
              <span
                className="text-xs font-medium leading-none"
                style={{ color: 'var(--success)' }}
              >
                Open to SWE Internships &middot; Greater Noida, Noida, Delhi NCR &amp; Remote
              </span>
            </div>
          </motion.div>

          {/* Name: high-contrast editorial scale with React Bits BlurText */}
          <BlurText
            as="h1"
            text="Pradyumna"
            animateBy="letters"
            direction="bottom"
            trigger="load"
            delay={0.08}
            stepDelay={0.032}
            duration={0.5}
            className={cn(
              'font-display font-bold',
              'text-[clamp(3.25rem,9vw,7.25rem)] leading-[0.95]'
            )}
            style={{
              color: 'var(--label-primary)',
              letterSpacing: '-0.045em',
              textWrap: 'balance',
            }}
          />

          {/* Role & Institution */}
          <motion.p
            variants={heroItem}
            className="text-sm sm:text-base md:text-lg font-medium font-mono"
            style={{ color: 'var(--accent)' }}
          >
            B.Tech CSE (AI/ML) at GL Bajaj ITM &middot; Software &amp; Web Developer
          </motion.p>

          {/* Single concise engineering positioning line */}
          <motion.p
            variants={heroItem}
            className="max-w-xl text-sm sm:text-base text-[var(--label-secondary)] leading-relaxed"
            style={{ textWrap: 'pretty' }}
          >
            Engineering offline-first PWAs, financial data pipelines, and performant 3D web systems.
          </motion.p>

          {/* Single quiet summary stats strip */}
          <HeroVisualStats />

          {/* CTAs: Magnet-enhanced primary action */}
          <motion.div
            variants={heroItem}
            className="flex flex-col sm:flex-row gap-3 items-center justify-center mt-1 pointer-events-auto"
          >
            <Magnet padding={70} magnetStrength={4} scale={1.02}>
              <GlassButton
                variant="primary"
                className="group"
                onClick={() => {
                  useScrollStore.getState().lockActiveRoom('work', 3000);
                  scrollTo('selected-work', {
                    offset: -80,
                    duration: 1.25,
                    onComplete: () => {
                      useScrollStore.getState().unlockActiveRoom();
                      window.history.pushState(null, '', getRouteUrl('/#selected-work'));
                    },
                  });
                }}
              >
                <span>View Projects</span>
                <ArrowRight
                  size={15}
                  className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </GlassButton>
            </Magnet>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={SPRING_SNAPPY}>
              <GlassButton
                variant="secondary"
                onClick={() => {
                  useScrollStore.getState().lockActiveRoom('contact', 3000);
                  scrollTo('contact', {
                    offset: -80,
                    duration: 1.25,
                    onComplete: () => {
                      useScrollStore.getState().unlockActiveRoom();
                      window.history.pushState(null, '', getRouteUrl('/#contact'));
                    },
                  });
                }}
              >
                Get in Touch
              </GlassButton>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue: fades out smoothly as user scrolls (hidden on mobile where bottom dock sits) */}
      <ScrollCue
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 z-10"
      >
        <span
          className="text-[10px] tracking-widest uppercase font-mono"
          style={{ color: 'var(--label-quaternary)' }}
        >
          Scroll
        </span>
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ color: 'var(--label-quaternary)' }}
        >
          <ChevronDown size={14} />
        </motion.div>
      </ScrollCue>
    </section>
  );
}

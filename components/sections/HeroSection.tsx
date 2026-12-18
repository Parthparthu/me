'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDownRight } from '@phosphor-icons/react';
import SplitText from '@/components/SplitText';
import ShinyText from '@/components/ShinyText';
import GlareHover from '@/components/GlareHover';
import Magnet from '@/components/Magnet';
import { SculptureHero } from '@/components/ui/liquid-sculpture-hero';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { ActionPill } from '@/components/ui/ActionPill';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { useScrollStore } from '@/store/useScrollStore';
import { getAssetPath, getRouteUrl } from '@/lib/utils';

const EASE_STUDIO = [0.32, 0.72, 0, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { theme } = useTheme();
  const { scrollTo } = useSmoothScroll();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType === 'touch' || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const jumpTo = (id: string, room: 'work' | 'contact') => {
    useScrollStore.getState().lockActiveRoom(room, 2400);
    scrollTo(id, {
      offset: -84,
      duration: 1.0,
      onComplete: () => {
        useScrollStore.getState().unlockActiveRoom();
        window.history.pushState(null, '', getRouteUrl(`/#${id}`));
      },
    });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[100dvh] flex items-center overflow-hidden pt-24 pb-12 sm:pb-16 px-4 sm:px-8"
    >
      {/* Interactive WebGL2 Liquid Sculpture Background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 opacity-45 dark:opacity-55"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 88% 86% at 52% 50%, black 58%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 88% 86% at 52% 50%, black 58%, transparent 100%)',
          }}
        >
          <SculptureHero
            visualOnly
            eventTargetRef={sectionRef}
            theme={theme}
            background={theme === 'dark' ? '#08090B' : '#F5F3EF'}
            darkBackground="#08090B"
            textColor={theme === 'dark' ? '#F5F3EF' : '#08090B'}
            accentColor={theme === 'dark' ? '#FFC900' : '#8A6500'}
            sculptureScale={0.95}
            mobileSculptureScale={0.85}
            particleDensity={0.75}
            ambient={true}
            ambientIntensity={0.35}
            speed={0.75}
            liquid={1.05}
            turbulence={0.85}
            radius={210}
            className="w-full h-full"
          />
        </div>
        {/* Directional & bottom edge scrims so display typography stays high-contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--bg-primary) 82%, transparent) 0%, color-mix(in srgb, var(--bg-primary) 38%, transparent) 52%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background: 'linear-gradient(to top, var(--bg-primary) 0%, transparent 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Asymmetric Editorial Typography Stack (4 elements max) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          {/* 1. Eyebrow #1 of 3 with React Bits ShinyText */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_STUDIO }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--separator-strong)] shadow-[var(--shadow-sm)]"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--success)] opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--success)]" />
            </span>
            <ShinyText
              text="Open to SWE Internships · NCR & Remote"
              speed={3.2}
              delay={1.5}
              color={theme === 'dark' ? '#CBC8C1' : '#34363C'}
              shineColor="#FFC900"
              className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.16em] whitespace-nowrap"
            />
          </motion.div>

          {/* 2. Monumental Two-Line Display Headline with Gradient & Inline Punctuation */}
          <h1 className="font-display font-black uppercase text-[clamp(2.65rem,5.4vw,5.25rem)] leading-[0.98] tracking-[-0.03em] max-w-4xl">
            <SplitText
              text="Pradyumna"
              tag="span"
              trigger="load"
              effect="rise"
              delay={35}
              duration={0.85}
              textAlign="left"
              className="block hero-heading"
            />
            <span className="block mt-1.5">
              <span className="hero-heading">builds</span>
              <span
                className="hidden sm:inline-block relative align-middle mx-3 w-20 md:w-24 h-10 md:h-12 rounded-full overflow-hidden border border-[var(--accent-border)] shadow-[var(--shadow-sm)] -translate-y-1 bg-[#08090B]"
                aria-hidden="true"
              >
                <Image
                  src={getAssetPath('/images/studio-detail.jpg')}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover scale-110"
                  priority
                />
              </span>{' '}
              <span className="text-[var(--accent)]">resilient</span>{' '}
              <span className="hero-heading">systems.</span>
            </span>
          </h1>

          {/* 3. Concise Subtext (<= 20 words) */}
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_STUDIO }}
            className="text-base sm:text-lg text-[var(--label-secondary)] leading-relaxed max-w-[54ch]"
          >
            B.Tech CSE (AI/ML) student at GL Bajaj ITM engineering offline-first PWAs, financial data parsers, and interactive 3D software.
          </motion.p>

          {/* 4. Primary & Secondary CTAs */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: EASE_STUDIO }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Magnet padding={60} magnetStrength={3.5} scale={1.01}>
              <ActionPill
                variant="primary"
                onClick={() => jumpTo('selected-work', 'work')}
                icon={<ArrowDownRight size={15} weight="bold" />}
              >
                View Projects
              </ActionPill>
            </Magnet>

            <ActionPill
              variant="secondary"
              showArrow={false}
              onClick={() => jumpTo('contact', 'contact')}
            >
              Get in Touch
            </ActionPill>
          </motion.div>
        </div>

        {/* Right: Machined Double-Bezel Hero Artifact with React Bits GlareHover */}
        <motion.div
          ref={frameRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: EASE_STUDIO }}
          style={
            reduceMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformPerspective: 1100,
                }
          }
          className="lg:col-span-5 w-full max-w-[390px] sm:max-w-[420px] mx-auto will-change-transform"
        >
          <DoubleBezel outerRadius="xl" innerClassName="overflow-hidden p-3 sm:p-4 flex flex-col gap-3">
            <GlareHover
              width="100%"
              height="auto"
              borderRadius="16px"
              glareColor="#FFC900"
              glareOpacity={0.22}
              glareSize={35}
              mode="hover"
              className="border border-[var(--separator)] bg-[var(--bg-grouped)]"
            >
              <div
                className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg-grouped)]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 50% 56%, rgba(255, 201, 0, 0.14) 0%, rgba(180, 118, 60, 0.08) 38%, transparent 72%)',
                }}
              >
                <Image
                  src={getAssetPath('/images/wmc-2023-bronze-medal.png')}
                  alt="IAM World Memory Championship 2023 Bronze Medal with royal blue championship ribbon"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 420px"
                  className="object-contain p-4 sm:p-5 drop-shadow-[0_18px_28px_rgba(0,0,0,0.42)]"
                />
              </div>
            </GlareHover>

            <div className="flex items-center justify-between gap-4 px-1 pt-0.5 text-xs font-mono">
              <div className="flex items-center gap-2 text-[var(--label-secondary)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-vivid)]" aria-hidden="true" />
                <span>WMC 2023 Bronze Medalist</span>
              </div>
              <span className="text-[var(--label-tertiary)] tabular-nums">IAM &middot; 2023</span>
            </div>
          </DoubleBezel>
        </motion.div>
      </div>
    </section>
  );
}

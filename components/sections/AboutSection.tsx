'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'motion/react';
import { GraduationCap } from '@phosphor-icons/react';
import { profile } from '@/data/profile';
import { DoubleBezel } from '@/components/ui/DoubleBezel';
import { getAssetPath } from '@/lib/utils';

const MANIFESTO =
  'Programming since 2019 and competing as a World Memory Championship Bronze Medalist, I apply spatial indexing and structured recall to build offline-first PWAs, financial data tools, and interactive 3D web systems.';

function AnimatedWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, start + 1.5 / total);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export function AboutSection() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  const words = MANIFESTO.split(' ');

  return (
    <section
      id="about"
      aria-label="About and core engineering capabilities"
      className="relative"
    >
      {/* Part 1: Manifesto with Scroll-Linked Opacity Reveal */}
      <div className="py-24 sm:py-32 px-4 sm:px-8 border-t border-[var(--separator)]">
        <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <h2 className="hero-heading font-display font-black uppercase text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.94] tracking-[-0.03em]">
              About Me
            </h2>

            <p
              ref={textRef}
              className="text-xl sm:text-2xl md:text-3xl font-medium leading-snug text-[var(--label-primary)] max-w-[42ch]"
            >
              {reduceMotion
                ? MANIFESTO
                : words.map((word, idx) => (
                    <AnimatedWord
                      key={`${word}-${idx}`}
                      word={word}
                      index={idx}
                      total={words.length}
                      progress={scrollYProgress}
                    />
                  ))}
            </p>
          </div>

          <div className="lg:col-span-5 max-w-[440px] w-full mx-auto lg:mx-0 lg:ml-auto">
            <DoubleBezel outerRadius="xl" innerClassName="overflow-hidden p-3 sm:p-4 flex flex-col gap-4">
              <div className="relative aspect-[5/5] w-full rounded-[16px] overflow-hidden border border-[var(--separator)] bg-[#1F2024]">
                <Image
                  src={getAssetPath('/images/pradyumna-portrait.jpg')}
                  alt="Illustrated portrait of Pradyumna Singh"
                  fill
                  sizes="(max-width: 1024px) 92vw, 440px"
                  className="object-cover object-top"
                />
              </div>

              <div className="px-2 pb-2 space-y-3">
                <div className="flex items-center gap-2.5 text-sm font-display font-bold text-[var(--label-primary)]">
                  <GraduationCap size={20} className="text-[var(--accent)] shrink-0" aria-hidden="true" />
                  <span>{profile.education.institution}</span>
                </div>
                <p className="text-sm text-[var(--label-secondary)] leading-relaxed">
                  {profile.education.degree} in {profile.education.field}. {profile.currentStatus}
                </p>
                <div className="pt-3 border-t border-[var(--separator)] flex items-center justify-between text-xs font-mono text-[var(--label-tertiary)]">
                  <span>{profile.education.location}</span>
                  <span className="tabular-nums text-[var(--accent)]">{profile.education.period}</span>
                </div>
              </div>
            </DoubleBezel>
          </div>
        </div>
      </div>

      {/* Part 2: Overlapping Rounded-Top Numbered Capabilities Sheet */}
      <div className="relative z-10 rounded-t-[36px] md:rounded-t-[52px] bg-[var(--bg-grouped)] border-t border-[var(--separator-strong)] px-4 sm:px-8 py-20 sm:py-28">
        <div className="max-w-5xl mx-auto w-full">
          <h2 className="font-display font-black uppercase text-center text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-[var(--label-primary)] mb-14 sm:mb-20">
            Capabilities
          </h2>

          <div className="divide-y divide-[var(--separator)] border-y border-[var(--separator)]">
            {profile.focusAreas.map((area, idx) => (
              <motion.div
                key={area.label}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0, margin: '60px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                className="py-8 sm:py-10 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-10"
              >
                <span className="font-display font-black text-5xl sm:text-7xl leading-none tracking-tight text-[var(--accent)] tabular-nums shrink-0 sm:w-28">
                  0{idx + 1}
                </span>

                <div className="space-y-2.5 flex-1">
                  <h3 className="font-display font-semibold uppercase text-xl sm:text-2xl tracking-tight text-[var(--label-primary)]">
                    {area.label}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--label-secondary)] leading-relaxed max-w-2xl">
                    {area.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(area.technologies ?? []).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[var(--bg-secondary)] border border-[var(--separator)] text-[var(--label-tertiary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

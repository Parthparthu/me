'use client';

import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isLast: boolean;
}

function ScrollWord({ word, progress, range, isLast }: WordProps) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <span className="relative inline-block">
      <motion.span style={{ opacity }} className="inline-block will-change-[opacity]">
        {word}
      </motion.span>
      {!isLast ? '\u00A0' : null}
    </span>
  );
}

export interface ScrollRevealParagraphProps {
  text: string;
  className?: string;
}

/**
 * ScrollRevealParagraph: Scroll-driven word-by-word opacity reveal inspired by
 * MotionSites narrative sections. Uses word spans (not character spans) to keep
 * DOM overhead low and preserves full accessible text for screen readers.
 */
export function ScrollRevealParagraph({ text, className = '' }: ScrollRevealParagraphProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  if (shouldReduceMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const start = index / words.length;
          const end = Math.min(1, (index + 1.35) / words.length);
          return (
            <ScrollWord
              key={`${word}-${index}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
              isLast={index === words.length - 1}
            />
          );
        })}
      </span>
    </p>
  );
}

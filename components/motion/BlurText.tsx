'use client';

import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EXPO } from '@/components/motion/MotionPrimitives';

export interface BlurTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stepDelay?: number;
  duration?: number;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  trigger?: 'load' | 'view';
}

/**
 * BlurText: Soft-focus staggered text entrance adapted from React Bits
 * to use framer-motion directly and respect prefers-reduced-motion.
 */
export function BlurText({
  text,
  className = '',
  style,
  delay = 0,
  stepDelay = 0.045,
  duration = 0.55,
  animateBy = 'words',
  direction = 'bottom',
  as = 'p',
  trigger = 'view',
}: BlurTextProps) {
  const shouldReduceMotion = useReducedMotion();

  const segments = useMemo(
    () => (animateBy === 'words' ? text.split(' ') : Array.from(text)),
    [text, animateBy]
  );

  const Tag = motion[as];
  const yOffset = direction === 'top' ? -14 : 14;

  if (shouldReduceMotion) {
    const StaticTag = as;
    return (
      <StaticTag className={className} style={style}>
        {text}
      </StaticTag>
    );
  }

  return (
    <Tag className={className} style={style} aria-label={text}>
      {segments.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          aria-hidden="true"
          className="inline-block will-change-transform"
          initial={{
            opacity: 0,
            y: yOffset,
            filter: 'blur(8px)',
          }}
          {...(trigger === 'load'
            ? { animate: { opacity: 1, y: 0, filter: 'blur(0px)' } }
            : {
                whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
                viewport: { once: true, margin: '-40px' },
              })}
          transition={{
            duration,
            delay: delay + index * stepDelay,
            ease: EASE_EXPO,
          }}
        >
          {segment === ' ' ? '\u00A0' : segment}
          {animateBy === 'words' && index < segments.length - 1 ? '\u00A0' : null}
        </motion.span>
      ))}
    </Tag>
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  animate,
} from 'framer-motion';

export const SPRING_SNAPPY = { type: 'spring', stiffness: 320, damping: 28 } as const;
export const SPRING_GENTLE = { type: 'spring', stiffness: 260, damping: 26 } as const;
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  className?: string;
}

/**
 * AnimatedCounter: Smoothly interpolates numeric stats on viewport entry.
 * Immediately displays the final value when prefers-reduced-motion is active.
 */
export function AnimatedCounter({
  value,
  duration = 1.1,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }
    if (!isInView) return;

    const startVal = hasAnimatedRef.current ? display : 0;
    hasAnimatedRef.current = true;

    const controls = animate(startVal, value, {
      duration,
      ease: EASE_EXPO,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, isInView, shouldReduceMotion, duration]);

  return (
    <span ref={ref} className={className}>
      {display.toLocaleString()}
    </span>
  );
}

interface ScrollCueProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * ScrollCue: Fades out smoothly as the user begins scrolling away from top.
 */
export function ScrollCue({ children, className }: ScrollCueProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 120], [1, 0]);
  const y = useTransform(scrollY, [0, 120], [0, 10]);

  return (
    <motion.div
      style={shouldReduceMotion ? undefined : { opacity, y }}
      className={className}
      aria-hidden="true"
    >
      {children}
    </motion.div>
  );
}

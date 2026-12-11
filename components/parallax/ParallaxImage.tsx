'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { PARALLAX_CONFIG } from '@/lib/parallax-config';
import { cn } from '@/lib/utils';

interface ParallaxImageProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

/**
 * ParallaxImage
 * Wraps media inside an overflow-hidden frame and applies a subtle counter-scroll
 * transform (at ~0.88x speed) to create optical depth within project cards.
 */
export function ParallaxImage({
  children,
  className = '',
  containerClassName = '',
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scale = shouldReduceMotion ? 1.0 : PARALLAX_CONFIG.cardImages.overflowScale;
  const travelDistance = shouldReduceMotion ? 0 : (isMobile ? 10 : 20);

  const y = useTransform(scrollYProgress, [0, 1], [-travelDistance, travelDistance]);

  const hasPositionClass = /\b(absolute|fixed|sticky|relative)\b/.test(containerClassName);

  return (
    <div
      ref={containerRef}
      className={cn('overflow-hidden', !hasPositionClass && 'relative', containerClassName)}
    >
      <motion.div
        style={{
          y,
          scale,
          willChange: shouldReduceMotion ? 'auto' : 'transform',
        }}
        className={cn('w-full h-full relative', className)}
      >
        {children}
      </motion.div>
    </div>
  );
}

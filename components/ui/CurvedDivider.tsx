'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface CurvedDividerProps {
  variant?: 'wave' | 'arc' | 'ribbon';
  flip?: boolean;
  className?: string;
}

/**
 * CurvedDivider: Flowing organic SVG curve transitioning between sections,
 * replacing straight horizontal rules with modern curved geometry.
 */
export function CurvedDivider({
  variant = 'wave',
  flip = false,
  className = '',
}: CurvedDividerProps) {
  const shouldReduceMotion = useReducedMotion();

  const path =
    variant === 'arc'
      ? 'M0,48 Q720,4 1440,48'
      : variant === 'ribbon'
      ? 'M0,36 C320,64 560,8 920,38 C1140,56 1300,20 1440,34'
      : 'M0,32 C360,68 1080,-4 1440,32';

  const fillPath = `${path} L1440,64 L0,64 Z`;

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 64"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-10 md:h-14 block"
      >
        <defs>
          <linearGradient id={`curve-stroke-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="25%" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.45" />
            <stop offset="75%" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`curve-fill-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.045" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d={fillPath} fill={`url(#curve-fill-${variant})`} />
        <motion.path
          d={path}
          stroke={`url(#curve-stroke-${variant})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0.25, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </div>
  );
}

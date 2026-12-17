'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollStore, type RoomId } from '@/store/useScrollStore';

// Ambient gradient maps per section (Graphite + Sunshine Yellow tones)
const AMBIENT_MAP: Record<RoomId, { x: string; y: string; color: string; scale: number }> = {
  hero: {
    x: '50%',
    y: '25%',
    color: 'radial-gradient(circle, rgba(255, 201, 40, 0.06) 0%, rgba(28, 29, 32, 0) 70%)',
    scale: 1.0,
  },
  work: {
    x: '70%',
    y: '45%',
    color: 'radial-gradient(circle, rgba(255, 201, 40, 0.05) 0%, rgba(28, 29, 32, 0) 70%)',
    scale: 1.15,
  },
  about: {
    x: '30%',
    y: '50%',
    color: 'radial-gradient(circle, rgba(242, 244, 241, 0.04) 0%, rgba(28, 29, 32, 0) 70%)',
    scale: 1.05,
  },
  skills: {
    x: '50%',
    y: '60%',
    color: 'radial-gradient(circle, rgba(255, 201, 40, 0.06) 0%, rgba(28, 29, 32, 0) 70%)',
    scale: 1.2,
  },
  journey: {
    x: '40%',
    y: '65%',
    color: 'radial-gradient(circle, rgba(255, 201, 40, 0.05) 0%, rgba(28, 29, 32, 0) 70%)',
    scale: 1.1,
  },
  contact: {
    x: '50%',
    y: '80%',
    color: 'radial-gradient(circle, rgba(255, 201, 40, 0.06) 0%, rgba(28, 29, 32, 0) 70%)',
    scale: 1.25,
  },
};

/**
 * SectionCrossfade
 * Smooth atmospheric background transitions as sections enter the viewport.
 */
export function SectionCrossfade() {
  const activeRoom = useScrollStore((s) => s.activeRoom);
  const current = AMBIENT_MAP[activeRoom] || AMBIENT_MAP.hero;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeRoom}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: current.scale }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full"
          style={{
            background: current.color,
            backgroundPosition: `${current.x} ${current.y}`,
          }}
        />
      </AnimatePresence>
    </div>
  );
}

'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from '@phosphor-icons/react';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { useScrollStore } from '@/store/useScrollStore';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    function handleScroll() {
      const isOver = window.scrollY > 480;
      setVisible((prev) => (prev !== isOver ? isOver : prev));
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    useScrollStore.getState().lockActiveRoom('hero', 3000);
    scrollTo(0, {
      duration: 1.1,
      onComplete: () => useScrollStore.getState().unlockActiveRoom(),
    });
  }, [scrollTo]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-[var(--z-sticky)] flex items-center justify-center w-11 h-11 rounded-full border border-[var(--separator-strong)] bg-[var(--bg-secondary)]/90 nav-surface-glass backdrop-blur-md text-[var(--label-secondary)] hover:text-[var(--label-primary)] hover:border-[var(--accent-border)] transition-colors shadow-[var(--shadow-md)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          aria-label="Scroll to top"
        >
          <ArrowUp size={17} weight="bold" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

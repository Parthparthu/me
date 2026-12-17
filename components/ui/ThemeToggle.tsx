/**
 * ThemeToggle: Restrained dark/light theme switch.
 * Rectangular with 8px radius per design rules.
 * Meets WCAG AA contrast and 44px min hit target.
 */
'use client';

import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '@/components/ui/ThemeProvider';
import { cn } from '@/lib/utils';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={cn(
        'relative flex items-center gap-1 p-1 rounded-lg',
        'border border-[var(--separator-strong)] bg-[var(--bg-surface-2)]',
        'hover:bg-[var(--bg-surface-hover)] transition-colors duration-150',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--border-focus)]',
        'min-h-[44px] touch-action-manipulation shrink-0',
        className
      )}
    >
      {/* Sliding indicator rendered behind icons (z-0) */}
      <motion.span
        initial={false}
        animate={{ x: isDark ? 36 : 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className="pointer-events-none absolute top-1 bottom-1 left-1 z-0 w-8 rounded-md bg-[var(--bg-surface-raised)] border border-[var(--separator-strong)] shadow-sm"
        aria-hidden="true"
      />

      {/* Sun */}
      <span
        className={cn(
          'relative z-10 w-8 h-8 rounded-md transition-colors duration-150 flex items-center justify-center shrink-0',
          !isDark ? 'text-[#946600]' : 'text-[var(--label-secondary)]'
        )}
      >
        <Sun size={15} strokeWidth={2.2} className="shrink-0" aria-hidden="true" />
      </span>

      {/* Moon */}
      <span
        className={cn(
          'relative z-10 w-8 h-8 rounded-md transition-colors duration-150 flex items-center justify-center shrink-0',
          isDark ? 'text-[#FFC928]' : 'text-[var(--label-secondary)]'
        )}
      >
        <Moon size={15} strokeWidth={2.2} className="shrink-0" aria-hidden="true" />
      </span>
    </button>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { Sun, Moon } from '@phosphor-icons/react';
import { useTheme } from '@/components/ui/ThemeProvider';
import { cn } from '@/lib/utils';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={cn('w-10 h-10 rounded-full bg-[var(--bg-grouped)] shrink-0', className)}
        aria-hidden="true"
      />
    );
  }

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={cn(
        'relative inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0',
        'text-[var(--label-secondary)] hover:text-[var(--label-primary)] hover:bg-[var(--bg-hover)]',
        'border border-[var(--separator)] hover:border-[var(--separator-strong)]',
        'transition-[background-color,color,border-color,transform] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]',
        'active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]',
        className
      )}
    >
      {isDark ? (
        <Sun size={17} weight="regular" className="text-[var(--accent)]" aria-hidden="true" />
      ) : (
        <Moon size={17} weight="regular" className="text-[var(--accent)]" aria-hidden="true" />
      )}
    </button>
  );
}

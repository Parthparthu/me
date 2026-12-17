'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { cn } from '@/lib/utils';

interface ActionPillProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: ReactNode;
  showArrow?: boolean;
  external?: boolean;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * ActionPill: Tactile pill CTA with optional nested button-in-button trailing circle.
 * Guarantees single-line label, >= 44px touch target, and WCAG AA contrast.
 */
export function ActionPill({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  icon,
  showArrow = true,
  external = false,
  disabled = false,
  className,
  ariaLabel,
}: ActionPillProps) {
  const baseClasses = cn(
    'group relative inline-flex items-center justify-between gap-3 rounded-full',
    'font-medium text-sm whitespace-nowrap shrink-0 min-h-[46px]',
    'transition-[transform,background-color,border-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
    'active:scale-[0.98] disabled:opacity-55 disabled:pointer-events-none',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
    showArrow ? 'pl-5 pr-2 py-1.5' : 'px-5 py-2.5',
    variant === 'primary' &&
      'bg-[var(--accent-vivid)] text-[#08090B] hover:bg-[var(--accent-vivid-hover)] shadow-[var(--shadow-sm)] font-semibold',
    variant === 'secondary' &&
      'bg-[var(--bg-secondary)] text-[var(--label-primary)] border border-[var(--separator-strong)] hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)]',
    variant === 'ghost' &&
      'bg-transparent text-[var(--label-primary)] border border-[var(--separator)] hover:bg-[var(--bg-hover)]',
    className
  );

  const circleClasses = cn(
    'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
    'transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
    'group-hover:scale-105 group-hover:translate-x-0.5 group-hover:-translate-y-[1px]',
    variant === 'primary'
      ? 'bg-[#08090B]/12 text-[#08090B]'
      : 'bg-[var(--bg-grouped)] text-[var(--accent)] border border-[var(--separator)]'
  );

  const content = (
    <>
      <span className="inline-flex items-center gap-2 leading-none">{children}</span>
      {showArrow && (
        <span className={circleClasses} aria-hidden="true">
          {icon ?? <ArrowUpRight size={15} weight="bold" />}
        </span>
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={baseClasses}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      {content}
    </button>
  );
}

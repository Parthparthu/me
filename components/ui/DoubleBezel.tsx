import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DoubleBezelProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  outerRadius?: 'lg' | 'xl';
  elevated?: boolean;
  as?: 'div' | 'article' | 'section';
}

/**
 * DoubleBezel: Machined nested hardware enclosure.
 * Outer tray (rounded-[28px], p-1.5, hairline ring) + concentric inner core
 * (rounded-[22px], surface fill, top specular highlight).
 */
export function DoubleBezel({
  children,
  className,
  innerClassName,
  outerRadius = 'xl',
  elevated = false,
  as: Component = 'div',
}: DoubleBezelProps) {
  const outerClass = outerRadius === 'xl' ? 'rounded-[28px]' : 'rounded-[22px]';
  const innerRadiusClass = outerRadius === 'xl' ? 'rounded-[22px]' : 'rounded-[16px]';

  return (
    <Component
      className={cn(
        outerClass,
        'p-1.5 bg-[var(--bezel-outer)] ring-1 ring-[var(--separator)] transition-[box-shadow,border-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
        className
      )}
    >
      <div
        className={cn(
          innerRadiusClass,
          elevated ? 'bg-[var(--bg-elevated)]' : 'bg-[var(--bg-secondary)]',
          'h-full w-full border border-[var(--separator)] shadow-[var(--shadow-sm)]',
          innerClassName
        )}
        style={{ boxShadow: 'var(--bezel-inset), var(--shadow-sm)' }}
      >
        {children}
      </div>
    </Component>
  );
}

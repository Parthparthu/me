'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Command, ArrowUpRight } from '@phosphor-icons/react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useScrollStore, type RoomId } from '@/store/useScrollStore';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { cn, getRouteUrl } from '@/lib/utils';

const NAV_LINKS = [
  { name: 'Work', href: '/#selected-work', section: 'work' },
  { name: 'About', href: '/#about', section: 'about' },
  { name: 'Journey', href: '/#journey', section: 'journey' },
  { name: 'Resume', href: '/resume', section: '' },
  { name: 'Contact', href: '/#contact', section: 'contact' },
];

const OVERLAY_LINKS = [
  { name: 'Home', href: '/', section: 'hero' },
  { name: 'Selected Work', href: '/#selected-work', section: 'work' },
  { name: 'All Projects', href: '/projects', section: '' },
  { name: 'About & Focus', href: '/#about', section: 'about' },
  { name: 'Journey', href: '/#journey', section: 'journey' },
  { name: 'Resume', href: '/resume', section: '' },
  { name: 'Interactive Demos', href: '/demos', section: '' },
  { name: 'Get in Touch', href: '/#contact', section: 'contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const activeRoom = useScrollStore((s) => s.activeRoom);
  const { scrollTo } = useSmoothScroll();

  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && y > 48) return true;
        if (prev && y < 18) return false;
        return prev;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openCommandPalette = useCallback(() => {
    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true })
    );
  }, []);

  const getIsActive = useCallback(
    (link: { href: string; section: string }) => {
      if (pathname !== '/') {
        return link.href === pathname || (link.href === '/#selected-work' && pathname.startsWith('/projects'));
      }
      if (link.section && activeRoom === link.section) return true;
      return false;
    },
    [activeRoom, pathname]
  );

  const handleNavClick = useCallback(
    (e: React.MouseEvent, link: { href: string; section: string }) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

      const isRoute = !link.href.startsWith('/#') && link.href !== '/';
      if (isRoute) return;

      const isHome =
        pathname === '/' ||
        (typeof window !== 'undefined' &&
          (window.location.pathname === '/' || window.location.pathname === ''));

      if (isHome) {
        e.preventDefault();
        if (link.section) {
          useScrollStore.getState().lockActiveRoom(link.section as RoomId, 2400);
        }
        if (link.section === 'hero' || link.href === '/') {
          scrollTo(0, {
            duration: 1.0,
            onComplete: () => {
              useScrollStore.getState().unlockActiveRoom();
              window.history.pushState(null, '', getRouteUrl('/'));
            },
          });
        } else {
          const targetId = link.href.replace('/#', '');
          scrollTo(targetId, {
            offset: -84,
            duration: 1.0,
            onComplete: () => {
              useScrollStore.getState().unlockActiveRoom();
              window.history.pushState(null, '', getRouteUrl(`/#${targetId}`));
            },
          });
        }
      }
    },
    [pathname, scrollTo]
  );

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Desktop & Mobile Floating Fluid Island Header */}
      <header className="fixed top-4 inset-x-0 z-[var(--z-header)] px-4 pointer-events-none">
        <div
          className={cn(
            'pointer-events-auto mx-auto flex items-center justify-between gap-3 rounded-full',
            'nav-surface-glass backdrop-blur-xl border border-[var(--separator-strong)]',
            'transition-[max-width,padding,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
            isScrolled
              ? 'max-w-[740px] px-3 py-1.5 bg-[var(--bg-secondary)]/88 shadow-[var(--shadow-nav)]'
              : 'max-w-[880px] px-4 py-2 bg-[var(--bg-secondary)]/78 shadow-[var(--shadow-sm)]'
          )}
        >
          {/* Brand Mark */}
          <Link
            href="/"
            scroll={false}
            onClick={(e) => handleNavClick(e, { href: '/', section: 'hero' })}
            aria-label="Pradyumna Home"
            translate="no"
            className="inline-flex items-center gap-2 pl-2 pr-3 min-h-[40px] rounded-full font-display font-bold text-base tracking-tight text-[var(--label-primary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--accent-vivid)]" aria-hidden="true" />
            <span>Pradyumna</span>
          </Link>

          {/* Desktop Single-Line Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = getIsActive(link);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  scroll={false}
                  onClick={(e) => handleNavClick(e, link)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors min-h-[38px] inline-flex items-center',
                    active
                      ? 'text-[var(--label-primary)]'
                      : 'text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="island-active-pill"
                      className="absolute inset-0 rounded-full bg-[var(--bg-active)] border border-[var(--separator)]"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette (Cmd+K or Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 h-10 rounded-full border border-[var(--separator)] bg-[var(--bg-grouped)]/80 hover:border-[var(--separator-strong)] text-xs font-mono text-[var(--label-secondary)] hover:text-[var(--label-primary)] transition-colors whitespace-nowrap"
            >
              <Command size={13} weight="regular" aria-hidden="true" />
              <span>K</span>
            </button>

            <ThemeToggle />

            {/* Mobile Hamburger Morph Button */}
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--separator)] bg-[var(--bg-grouped)] text-[var(--label-primary)]"
            >
              <span className="relative w-4 h-3 flex flex-col justify-between items-center" aria-hidden="true">
                <span
                  className={cn(
                    'block w-4 h-[1.5px] bg-current rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] origin-center',
                    mobileMenuOpen ? 'translate-y-[5px] rotate-45' : ''
                  )}
                />
                <span
                  className={cn(
                    'block w-4 h-[1.5px] bg-current rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] origin-center',
                    mobileMenuOpen ? '-translate-y-[5.5px] -rotate-45' : ''
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Staggered Navigation Overlay (Mobile) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-[calc(var(--z-header)-1)] md:hidden bg-[var(--bg-primary)]/95 nav-surface-glass backdrop-blur-2xl flex flex-col justify-between pt-24 pb-10 px-6 overflow-y-auto"
            style={{ overscrollBehavior: 'contain' }}
          >
            <nav aria-label="Full navigation" className="flex flex-col gap-1">
              {OVERLAY_LINKS.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.05 + index * 0.04,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    scroll={false}
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      handleNavClick(e, link);
                    }}
                    className="group flex items-center justify-between py-3.5 border-b border-[var(--separator)] text-2xl font-display font-semibold tracking-tight text-[var(--label-primary)] hover:text-[var(--accent)] transition-colors min-h-[52px]"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={20}
                      className="text-[var(--label-quaternary)] group-hover:text-[var(--accent)] transition-colors"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="pt-8 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openCommandPalette();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--separator-strong)] bg-[var(--bg-secondary)] text-xs font-mono text-[var(--label-primary)] min-h-[44px]"
              >
                <Command size={14} aria-hidden="true" />
                <span>Command Palette</span>
              </button>
              <span className="text-xs font-mono text-[var(--label-tertiary)]">
                Greater Noida, India
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

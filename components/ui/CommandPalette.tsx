'use client';

import { useEffect, useState, useCallback, useMemo, type ComponentType } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import {
  MagnifyingGlass,
  TerminalWindow,
  Sun,
  Moon,
  Folders,
  User,
  House,
  EnvelopeSimple,
  FileText,
  Sparkle,
} from '@phosphor-icons/react';
import { Github, Linkedin, Instagram } from '@/components/icons/SocialIcons';
import { projects } from '@/data/projects';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { useScrollStore } from '@/store/useScrollStore';
import { getRouteUrl } from '@/lib/utils';

interface CommandItem {
  id: string;
  title: string;
  category: 'Navigation' | 'Projects' | 'Theme' | 'Links';
  icon: ComponentType<{ size?: number; className?: string }>;
  action: () => void;
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setSelectedIndex(0);
  }, []);

  const commands = useMemo<CommandItem[]>(() => {
    const scrollSection = (room: 'hero' | 'about' | 'journey' | 'contact', id: string) => {
      close();
      if (pathname === '/') {
        useScrollStore.getState().lockActiveRoom(room, 2400);
        window.history.pushState(null, '', getRouteUrl(id === 'hero' ? '/' : `/#${id}`));
        scrollTo(id === 'hero' ? 0 : id, {
          offset: id === 'hero' ? 0 : -84,
          duration: 1.0,
          onComplete: () => useScrollStore.getState().unlockActiveRoom(),
        });
      } else {
        router.push(id === 'hero' ? '/' : `/#${id}`);
      }
    };

    const baseCommands: CommandItem[] = [
      { id: 'home', title: 'Home', category: 'Navigation', icon: House, action: () => scrollSection('hero', 'hero') },
      { id: 'projects', title: 'All Projects Catalog', category: 'Navigation', icon: Folders, action: () => { router.push('/projects'); close(); } },
      { id: 'about', title: 'About & Engineering Focus', category: 'Navigation', icon: User, action: () => scrollSection('about', 'about') },
      { id: 'journey', title: 'Engineering Journey', category: 'Navigation', icon: TerminalWindow, action: () => scrollSection('journey', 'journey') },
      { id: 'contact', title: 'Get in Touch', category: 'Navigation', icon: EnvelopeSimple, action: () => scrollSection('contact', 'contact') },
      { id: 'resume', title: 'Resume / CV', category: 'Navigation', icon: FileText, action: () => { router.push('/resume'); close(); } },
      { id: 'demos', title: 'Interactive Component Demos', category: 'Navigation', icon: Sparkle, action: () => { router.push('/demos'); close(); } },
      {
        id: 'theme',
        title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        category: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          toggleTheme();
          close();
        },
      },
      { id: 'github', title: 'GitHub (@Parthparthu)', category: 'Links', icon: Github, action: () => { window.open('https://github.com/Parthparthu', '_blank'); close(); } },
      { id: 'linkedin', title: 'LinkedIn (pradyumna05)', category: 'Links', icon: Linkedin, action: () => { window.open('https://www.linkedin.com/in/pradyumna05', '_blank'); close(); } },
      { id: 'instagram', title: 'Instagram (@pradyumna_in_)', category: 'Links', icon: Instagram, action: () => { window.open('https://www.instagram.com/pradyumna_in_/', '_blank'); close(); } },
    ];

    const projectCommands: CommandItem[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      title: `${p.name} · ${p.tagline}`,
      category: 'Projects',
      icon: Folders,
      action: () => {
        router.push(`/projects/${p.slug}`);
        close();
      },
    }));

    return [...baseCommands, ...projectCommands];
  }, [router, pathname, scrollTo, theme, toggleTheme, close]);

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (c) => c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
      e.preventDefault();
      filteredCommands[selectedIndex].action();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-[var(--z-command-palette)] flex items-start justify-center pt-20 px-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 bg-black/65 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
            style={{ overscrollBehavior: 'contain' }}
            className="relative z-10 w-full max-w-xl rounded-[24px] p-1.5 bg-[var(--bezel-outer)] ring-1 ring-[var(--separator-strong)] shadow-[var(--shadow-lg)]"
          >
            <div className="rounded-[18px] bg-[var(--bg-secondary)] border border-[var(--separator)] overflow-hidden">
              <div className="flex items-center px-4 py-3.5 border-b border-[var(--separator)] gap-3">
                <MagnifyingGlass size={18} className="text-[var(--accent)] shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Jump to a section, project, or action…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent text-sm text-[var(--label-primary)] placeholder:text-[var(--label-tertiary)] focus:outline-none"
                />
                <kbd className="px-2 py-0.5 text-[11px] font-mono bg-[var(--bg-grouped)] border border-[var(--separator)] rounded text-[var(--label-tertiary)]">
                  ESC
                </kbd>
              </div>

              <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
                {filteredCommands.length === 0 ? (
                  <div className="py-8 text-center text-sm text-[var(--label-tertiary)]">
                    No results for &ldquo;{query}&rdquo;
                  </div>
                ) : (
                  filteredCommands.map((command, idx) => {
                    const Icon = command.icon;
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={command.id}
                        type="button"
                        onClick={command.action}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-[12px] text-left text-sm transition-colors min-h-[44px] ${
                          isSelected
                            ? 'bg-[var(--accent-subtle)] text-[var(--accent)]'
                            : 'text-[var(--label-primary)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Icon
                            size={16}
                            className={`shrink-0 ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--label-tertiary)]'}`}
                          />
                          <span className="truncate font-medium">{command.title}</span>
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--label-tertiary)] px-2 py-0.5 rounded bg-[var(--bg-grouped)] shrink-0 ml-2">
                          {command.category}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--separator)] bg-[var(--bg-grouped)] text-[11px] font-mono text-[var(--label-tertiary)]">
                <span>Navigate: ↑ ↓</span>
                <span>Select: ↵</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

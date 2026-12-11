'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Terminal, 
  Sun, 
  Moon, 
  FolderKanban, 
  User, 
  House,
  Mail, 
  FileText, 
  type LucideIcon
} from 'lucide-react';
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
  icon: LucideIcon;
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

  // Lock body scroll when open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K)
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
    const baseCommands: CommandItem[] = [
      {
        id: 'home',
        title: 'Home',
        category: 'Navigation',
        icon: House,
        action: () => {
          close();
          if (pathname === '/') {
            useScrollStore.getState().lockActiveRoom('hero', 3000);
            window.history.pushState(null, '', getRouteUrl('/'));
            scrollTo(0, {
              duration: 1.25,
              onComplete: () => useScrollStore.getState().unlockActiveRoom(),
            });
          } else {
            router.push('/');
          }
        },
      },
      {
        id: 'projects',
        title: 'All Projects',
        category: 'Navigation',
        icon: FolderKanban,
        action: () => { router.push('/projects'); close(); },
      },
      {
        id: 'about',
        title: 'About Me',
        category: 'Navigation',
        icon: User,
        action: () => {
          close();
          if (pathname === '/') {
            useScrollStore.getState().lockActiveRoom('about', 3000);
            window.history.pushState(null, '', getRouteUrl('/#about'));
            scrollTo('about', {
              offset: -60,
              duration: 1.25,
              onComplete: () => useScrollStore.getState().unlockActiveRoom(),
            });
          } else {
            router.push('/#about');
          }
        },
      },
      {
        id: 'journey',
        title: 'My Journey',
        category: 'Navigation',
        icon: Terminal,
        action: () => {
          close();
          if (pathname === '/') {
            useScrollStore.getState().lockActiveRoom('journey', 3000);
            window.history.pushState(null, '', getRouteUrl('/#journey'));
            scrollTo('journey', {
              offset: -60,
              duration: 1.25,
              onComplete: () => useScrollStore.getState().unlockActiveRoom(),
            });
          } else {
            router.push('/#journey');
          }
        },
      },
      {
        id: 'contact',
        title: 'Contact',
        category: 'Navigation',
        icon: Mail,
        action: () => {
          close();
          if (pathname === '/') {
            useScrollStore.getState().lockActiveRoom('contact', 3000);
            window.history.pushState(null, '', getRouteUrl('/#contact'));
            scrollTo('contact', {
              offset: -60,
              duration: 1.25,
              onComplete: () => useScrollStore.getState().unlockActiveRoom(),
            });
          } else {
            router.push('/#contact');
          }
        },
      },
      {
        id: 'resume',
        title: 'View Resume',
        category: 'Navigation',
        icon: FileText,
        action: () => { router.push('/resume'); close(); },
      },
      {
        id: 'theme',
        title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        category: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => { toggleTheme(); close(); },
      },
      {
        id: 'github',
        title: 'GitHub Profile (@Parthparthu)',
        category: 'Links',
        icon: Github,
        action: () => { window.open('https://github.com/Parthparthu', '_blank'); close(); },
      },
      {
        id: 'linkedin',
        title: 'LinkedIn Profile (pradyumna05)',
        category: 'Links',
        icon: Linkedin,
        action: () => { window.open('https://www.linkedin.com/in/pradyumna05', '_blank'); close(); },
      },
      {
        id: 'instagram',
        title: 'Instagram Profile (@pradyumna_in_)',
        category: 'Links',
        icon: Instagram,
        action: () => { window.open('https://www.instagram.com/pradyumna_in_/', '_blank'); close(); },
      },
    ];

    const projectCommands: CommandItem[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      title: `${p.name}: ${p.tagline}`,
      category: 'Projects',
      icon: FolderKanban,
      action: () => { router.push(`/projects/${p.slug}`); close(); },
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

  // Handle arrow keys
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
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
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={{ overscrollBehavior: 'contain' }}
            className="relative w-full max-w-xl rounded-xl bg-[var(--bg-surface)] border border-[var(--border-specular)] shadow-2xl overflow-hidden z-10"
          >
            {/* Search Input */}
            <div className="flex items-center px-4 py-3.5 border-b border-[var(--border-subtle)] gap-3">
              <Search className="w-5 h-5 text-[var(--accent-primary)] shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Type a command or search projects…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="px-2 py-0.5 text-xs font-mono bg-[var(--bg-surface-raised)] border border-[var(--border-subtle)] rounded text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            {/* List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filteredCommands.length === 0 ? (
                <div className="py-8 text-center text-sm text-[var(--text-muted)]">
                  No commands matching &ldquo;{query}&rdquo;
                </div>
              ) : (
                filteredCommands.map((command, idx) => {
                  const Icon = command.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={command.id}
                      onClick={command.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-sm transition-colors ${
                        isSelected
                          ? 'bg-[var(--accent-primary-subtle)] text-[var(--accent-primary)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface-raised)]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'}`} />
                        <span className="truncate font-medium">{command.title}</span>
                      </div>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-[var(--text-muted)] px-1.5 py-0.5 rounded bg-[var(--bg-surface-2)]">
                        {command.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-xs text-[var(--text-muted)]">
              <span>Navigate with <kbd>↑</kbd> <kbd>↓</kbd></span>
              <span>Open with <kbd>↵</kbd></span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

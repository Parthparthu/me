/**
 * ThemeProvider: Bridges the Zustand theme store with the DOM data-theme attribute.
 * Syncs the Zustand store with localStorage on mount for SSR hydration safety.
 * Handles system preference listeners, favicon swapping, and theme-color meta updates.
 */
'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from 'react';
import { MotionConfig } from 'framer-motion';
import { useSceneStore } from '@/store/useSceneStore';
import { getAssetPath } from '@/lib/utils';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  isManualOverride: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { theme: zustandTheme, setTheme: setZustandTheme } = useSceneStore();
  const [mounted, setMounted] = useState(false);
  const [isManualOverride, setIsManualOverride] = useState(false);
  const isManualRef = useRef(false);

  useEffect(() => {
    // Rehydrate persisted Zustand state after hydration to avoid SSR mismatch
    useSceneStore.persist.rehydrate();

    // Check localStorage on mount; default to dark theme when unset
    const stored = localStorage.getItem('portfolio-theme') as Theme | null;
    if (stored === 'dark' || stored === 'light') {
      isManualRef.current = true;
      setIsManualOverride(true);
      setZustandTheme(stored);
    } else {
      setZustandTheme('dark');
    }
    setMounted(true);

    return undefined;
  }, [setZustandTheme]);

  // Synchronize DOM attributes, color-scheme, meta theme-color, and favicon
  useEffect(() => {
    if (!mounted) return;

    // Apply data-theme to <html>
    document.documentElement.setAttribute('data-theme', zustandTheme);
    document.documentElement.style.colorScheme = zustandTheme;

    // Update meta theme-color
    const themeColor = zustandTheme === 'dark' ? '#08090B' : '#F5F3EF';
    const metaThemeColors = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaThemeColors.length > 0) {
      metaThemeColors.forEach((m) => m.setAttribute('content', themeColor));
    } else {
      const meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      meta.setAttribute('content', themeColor);
      document.head.appendChild(meta);
    }

    // Update SVG favicon to match theme
    const svgFavicon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
    if (svgFavicon) {
      svgFavicon.href = getAssetPath(
        zustandTheme === 'dark' ? '/favicon.svg' : '/favicon-light.svg'
      );
    }
  }, [zustandTheme, mounted]);

  const setTheme = useCallback(
    (t: Theme) => {
      isManualRef.current = true;
      setIsManualOverride(true);
      localStorage.setItem('portfolio-theme', t);
      setZustandTheme(t);
    },
    [setZustandTheme]
  );

  const toggleTheme = useCallback(() => {
    isManualRef.current = true;
    setIsManualOverride(true);
    const nextTheme: Theme = zustandTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', nextTheme);
    setZustandTheme(nextTheme);
  }, [zustandTheme, setZustandTheme]);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeContext.Provider
        value={{
          theme: zustandTheme,
          setTheme,
          toggleTheme,
          isManualOverride,
        }}
      >
        {children}
      </ThemeContext.Provider>
    </MotionConfig>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

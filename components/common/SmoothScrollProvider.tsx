'use client';

import { useEffect, useRef, createContext, useContext, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useScrollStore, type RoomId } from '@/store/useScrollStore';

// Context so child components can access lenis instance if needed
const LenisContext = createContext<React.MutableRefObject<Lenis | null>>({ current: null });
export const useLenis = () => useContext(LenisContext);

const SECTION_ELEMENTS: { id: string; room: RoomId }[] = [
  { id: 'hero', room: 'hero' },
  { id: 'selected-work', room: 'work' },
  { id: 'about', room: 'about' },
  { id: 'skills', room: 'about' },
  { id: 'journey', room: 'journey' },
  { id: 'achievements', room: 'journey' },
  { id: 'github', room: 'journey' },
  { id: 'contact', room: 'contact' },
];

function updateActiveRoom() {
  if (typeof window === 'undefined') return;
  const store = useScrollStore.getState();
  if (Date.now() < store.navLockUntil) return;

  const y = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight;
  const clientHeight = window.innerHeight;

  if (y < 80) {
    if (store.activeRoom !== 'hero') store.setActiveRoom('hero');
    return;
  }

  if (y + clientHeight >= scrollHeight - 80) {
    if (store.activeRoom !== 'contact') store.setActiveRoom('contact');
    return;
  }

  const checkpoint = Math.min(Math.max(clientHeight * 0.35, 160), 320);

  for (let i = SECTION_ELEMENTS.length - 1; i >= 0; i--) {
    const { id, room } = SECTION_ELEMENTS[i];
    const el = document.getElementById(id);
    if (!el) continue;
    const rectTop = el.getBoundingClientRect().top;
    if (rectTop <= checkpoint) {
      if (store.activeRoom !== room) {
        store.setActiveRoom(room);
      }
      return;
    }
  }

  if (store.activeRoom !== 'hero') {
    store.setActiveRoom('hero');
  }
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const { setScroll } = useScrollStore.getState();

  useEffect(() => {
    // User interaction immediately unlocks programmatic nav lock
    const handleUserInteraction = () => {
      if (useScrollStore.getState().navLockUntil > 0) {
        useScrollStore.getState().unlockActiveRoom();
      }
    };
    const handleResize = () => {
      updateActiveRoom();
    };

    window.addEventListener('wheel', handleUserInteraction, { passive: true });
    window.addEventListener('touchstart', handleUserInteraction, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    // Initial check on mount
    const initialTimer = setTimeout(() => {
      updateActiveRoom();
    }, 150);

    // Respect reduced motion and mobile touch devices: 100% native scrolling
    const isTouchOnly =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches &&
      !window.matchMedia('(pointer: fine)').matches;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouchOnly || prefersReduced) {
      const handleNativeScroll = () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollHeight > 0 ? Math.min(Math.max(window.scrollY / scrollHeight, 0), 1) : 0;
        setScroll(progress, window.scrollY, 0);
        updateActiveRoom();
      };

      window.addEventListener('scroll', handleNativeScroll, { passive: true });
      return () => {
        clearTimeout(initialTimer);
        window.removeEventListener('wheel', handleUserInteraction);
        window.removeEventListener('touchstart', handleUserInteraction);
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', handleNativeScroll);
      };
    }

    const lenis = new Lenis({
      duration: 0.5,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.0,
      infinite: false,
      syncTouch: false,
      autoRaf: false,
    });
    lenisRef.current = lenis;
    if (typeof window !== 'undefined') {
      (window as any).__lenis = lenis;
    }

    // Update scroll store on every Lenis tick and fallback native scroll
    lenis.on('scroll', ({ progress, scroll, velocity }: {
      progress: number;
      scroll: number;
      velocity: number;
    }) => {
      setScroll(progress, scroll, velocity);
      updateActiveRoom();
    });

    const handleWindowScroll = () => {
      updateActiveRoom();
    };
    window.addEventListener('scroll', handleWindowScroll, { passive: true });

    let rafId: number | null = null;
    const tick = (now: number) => {
      lenis.raf(now);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Handle initial hash in URL (e.g. direct load to /#about)
    let initialHashTimer: NodeJS.Timeout | null = null;
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash;
      const cleanHash = hash.replace(/^[#/]+/, '').toLowerCase();
      let targetRoom: RoomId | null = null;
      if (cleanHash === 'selected-work' || cleanHash === 'work') targetRoom = 'work';
      else if (cleanHash === 'about') targetRoom = 'about';
      else if (cleanHash === 'journey') targetRoom = 'journey';
      else if (cleanHash === 'contact') targetRoom = 'contact';
      else if (cleanHash === 'hero') targetRoom = 'hero';

      if (targetRoom) {
        useScrollStore.getState().lockActiveRoom(targetRoom, 3000);
      }

      initialHashTimer = setTimeout(() => {
        const target =
          document.querySelector(hash) ||
          (cleanHash === 'work' ? document.getElementById('selected-work') : null);
        if (target) {
          lenis.scrollTo(target as HTMLElement, {
            offset: -80,
            duration: 1.25,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            onComplete: () => useScrollStore.getState().unlockActiveRoom(),
          });
        }
      }, 300);
    }

    // Handle browser back/forward button hash changes
    const handlePopState = () => {
      const hash = window.location.hash;
      if (hash) {
        const cleanHash = hash.replace(/^[#/]+/, '').toLowerCase();
        let targetRoom: RoomId | null = null;
        if (cleanHash === 'selected-work' || cleanHash === 'work') targetRoom = 'work';
        else if (cleanHash === 'about') targetRoom = 'about';
        else if (cleanHash === 'journey') targetRoom = 'journey';
        else if (cleanHash === 'contact') targetRoom = 'contact';
        else if (cleanHash === 'hero') targetRoom = 'hero';

        if (targetRoom) {
          useScrollStore.getState().lockActiveRoom(targetRoom, 3000);
        }

        const target =
          document.querySelector(hash) ||
          (cleanHash === 'work' ? document.getElementById('selected-work') : null);
        if (target) {
          lenis.scrollTo(target as HTMLElement, {
            offset: -80,
            duration: 1.25,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            onComplete: () => useScrollStore.getState().unlockActiveRoom(),
          });
        }
      } else {
        useScrollStore.getState().lockActiveRoom('hero', 3000);
        lenis.scrollTo(0, {
          duration: 1.25,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          onComplete: () => useScrollStore.getState().unlockActiveRoom(),
        });
      }
    };
    window.addEventListener('popstate', handlePopState);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (initialHashTimer) clearTimeout(initialHashTimer);
      clearTimeout(initialTimer);
      window.removeEventListener('wheel', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleWindowScroll);
      window.removeEventListener('popstate', handlePopState);
      if (typeof window !== 'undefined') {
        delete (window as any).__lenis;
      }
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [setScroll]);

  return (
    <LenisContext.Provider value={lenisRef}>
      {children}
    </LenisContext.Provider>
  );
}

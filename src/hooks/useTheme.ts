'use client';

import { useState, useEffect, useCallback } from 'react';
import { ThemeMode } from '@/types';

const THEME_KEY = 'iffah-mode';

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>('light');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let stored: string | null = null;
    try {
      stored = localStorage.getItem(THEME_KEY);
    } catch (_) {}

    const isDark = stored === 'dark' || document.documentElement.dataset.mode === 'dark';
    const initial: ThemeMode = isDark ? 'dark' : 'light';

    setThemeState(initial);
    if (initial === 'dark') {
      document.documentElement.dataset.mode = 'dark';
    } else {
      delete document.documentElement.dataset.mode;
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    themeMeta?.setAttribute('content', initial === 'dark' ? '#0B1120' : '#F8FAFC');

    const observer = new MutationObserver(() => {
      const mode = document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light';
      setThemeState(mode);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode'],
    });

    return () => observer.disconnect();
  }, []);

  const setTheme = useCallback((newTheme: ThemeMode, animate = true) => {
    const apply = () => {
      if (newTheme === 'dark') {
        document.documentElement.dataset.mode = 'dark';
      } else {
        delete document.documentElement.dataset.mode;
      }

      const themeMeta = document.querySelector('meta[name="theme-color"]');
      themeMeta?.setAttribute('content', newTheme === 'dark' ? '#0B1120' : '#F8FAFC');

      const cordHit = document.getElementById('cordHit');
      cordHit?.setAttribute('aria-checked', String(newTheme === 'dark'));

      try {
        localStorage.setItem(THEME_KEY, newTheme);
      } catch (_) {}

      setThemeState(newTheme);
    };

    if (
      animate &&
      typeof document !== 'undefined' &&
      'startViewTransition' in document &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const currentMode =
      typeof document !== 'undefined' && document.documentElement.dataset.mode === 'dark'
        ? 'dark'
        : 'light';
    setTheme(currentMode === 'dark' ? 'light' : 'dark', true);
  }, [setTheme]);

  return {
    theme,
    setTheme,
    toggleTheme,
    isDark: theme === 'dark',
  };
}

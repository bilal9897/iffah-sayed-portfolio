'use client';

import { useState, useEffect } from 'react';

export interface ViewportState {
  width: number;
  height: number;
  scrollY: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  dpr: number;
  isReducedMotion: boolean;
}

export function useViewport(): ViewportState {
  const [viewport, setViewport] = useState<ViewportState>({
    width: 1200,
    height: 800,
    scrollY: 0,
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    dpr: 1,
    isReducedMotion: false,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const update = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const scroll = window.scrollY;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      setViewport({
        width: w,
        height: h,
        scrollY: scroll,
        isMobile: w < 640,
        isTablet: w >= 640 && w < 1024,
        isDesktop: w >= 1024,
        dpr,
        isReducedMotion: isReduced,
      });
    };

    update();

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setViewport((prev) => ({ ...prev, scrollY: window.scrollY }));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return viewport;
}

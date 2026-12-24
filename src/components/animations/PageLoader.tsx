'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { LOADER_PILLS } from '@/lib/constants';

export function PageLoader() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [activePills, setActivePills] = useState<number[]>([]);
  const [isOut, setIsOut] = useState(false);
  const [isGone, setIsGone] = useState(false);

  useEffect(() => {
    // If user is directly visiting an inner room route, or automated crawler/reduced motion, skip intro immediately
    const isCrawlerOrBot =
      typeof navigator !== 'undefined' &&
      (navigator.webdriver ||
        /bot|crawl|spider|slurp|googlebot|bingbot|oai-searchbot|chatgpt|claude|perplexity|lighthouse|headless|facebookexternalhit|twitterbot|linkedinbot/i.test(
          navigator.userAgent
        ));

    if (
      (pathname && pathname !== '/') ||
      isCrawlerOrBot ||
      !document.documentElement.classList.contains('anim-init') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      document.documentElement.classList.remove('anim-init');
      document.body.classList.add('ready');
      setIsGone(true);
      return;
    }

    const duration = 1400; // ms
    const t0 = performance.now();
    let animFrame: number;

    const ease = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - t0);
      const rawProgress = Math.min(1, elapsed / duration);
      const easedProgress = ease(rawProgress);

      setProgress(easedProgress);

      // Light up pill cards progressively
      const count = LOADER_PILLS.length;
      const active = LOADER_PILLS.filter(
        (_, k) => rawProgress >= k / count + 0.02 || rawProgress >= 1
      ).map((p) => p.k);
      setActivePills(active);

      if (rawProgress < 1) {
        animFrame = requestAnimationFrame(tick);
      } else {
        // Complete (100%): hold briefly so user sees all pills stacked
        setTimeout(() => {
          setIsOut(true);
          // Hero plays entrance as curtain lifts
          setTimeout(() => {
            document.body.classList.add('ready');
            window.dispatchEvent(new Event('intro:ready'));
          }, 260);

          // Remove loader from DOM after flyout completes
          setTimeout(() => {
            setIsGone(true);
          }, 950);
        }, 220);
      }
    };

    animFrame = requestAnimationFrame(tick);

    return () => {
      if (animFrame) cancelAnimationFrame(animFrame);
    };
  }, [pathname]);

  if (isGone) return null;

  const displayPercent = Math.min(100, Math.round(progress * 100));

  return (
    <div
      className={`loader ${isOut ? 'out' : ''}`}
      id="loader"
      aria-hidden="true"
      style={{ ['--p' as string]: progress.toFixed(3) } as React.CSSProperties}
    >
      <div className="ld__bg" />

      <div className="ld__stack">
        {LOADER_PILLS.map((pill) => (
          <div
            key={pill.k}
            className={`ld__pill ${activePills.includes(pill.k) ? 'on' : ''}`}
            style={
              {
                '--k': pill.k,
                '--c': pill.c,
                '--t': pill.t,
                '--dir': pill.dir,
              } as React.CSSProperties
            }
          >
            <span>{pill.label}</span>
          </div>
        ))}
      </div>

      <div className="ld__hud">
        <div className="ld__top">
          <b>Iffah Sayed</b>
          <span>Data · Security · Coordination</span>
        </div>

        <div className="ld__bot">
          <div className="ld__num">
            <small>INITIALIZING</small>
            {String(displayPercent).padStart(3, '0')}%
          </div>
          <div className="ld__bar">
            <i style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

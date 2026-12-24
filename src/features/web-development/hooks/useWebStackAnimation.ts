'use client';

import { useEffect, RefObject } from 'react';

/**
 * Isolated animation hook for Web Development project cards.
 * Controls card stacking scales, dimming, and screenshot auto-scrolling.
 */
export function useWebStackAnimation(stackRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const cards = Array.from(stack.querySelectorAll<HTMLElement>('.card'));
    if (!cards.length) return;

    const SPEED = 28;
    const REST = 1100;

    interface ShotState {
      c: HTMLElement;
      img: HTMLImageElement;
      scr: HTMLElement;
      pos: number;
      dist: number;
      dir: number;
      wait: number;
      held: boolean;
      covered: boolean;
      measure: () => void;
    }

    const shots: ShotState[] = cards
      .map((c) => {
        const img = c.querySelector<HTMLImageElement>('img.page');
        const scr = c.querySelector<HTMLElement>('.mon__screen');
        if (!img || !scr) return null;
        const s: ShotState = {
          c,
          img,
          scr,
          pos: 0,
          dist: 0,
          dir: 1,
          wait: REST,
          held: false,
          covered: false,
          measure: () => {
            s.dist = Math.max(0, img.offsetHeight - scr.clientHeight);
            s.pos = Math.min(s.pos, s.dist);
            img.style.transform = `translate3d(0, ${-s.pos.toFixed(1)}px, 0)`;
          },
        };
        if (img.complete && img.naturalWidth) s.measure();
        else img.addEventListener('load', s.measure, { once: true });
        return s;
      })
      .filter((s): s is ShotState => s !== null);

    const onResize = () => shots.forEach((s) => s.measure());
    window.addEventListener('resize', onResize);

    const stackFx = () => {
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        let p = 0;
        if (next) {
          const top = parseFloat(getComputedStyle(c).top) || 72;
          const h = c.offsetHeight;
          p = Math.min(1, Math.max(0, (top + h - next.getBoundingClientRect().top) / h));
        }
        c.style.transform = p ? `scale(${(1 - p * 0.06).toFixed(4)})` : '';
        const dim = c.querySelector<HTMLElement>('.card__dim');
        if (dim) {
          dim.style.opacity = (p * 0.28).toFixed(3);
        }
      });
    };

    window.addEventListener('scroll', stackFx, { passive: true });
    stackFx();

    const isCrawler =
      typeof navigator !== 'undefined' &&
      (navigator.webdriver ||
        /bot|crawl|spider|slurp|googlebot|bingbot|oai-searchbot|chatgpt|claude|perplexity|lighthouse|headless/i.test(
          navigator.userAgent
        ));

    if (!isCrawler && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('anim-cards');
    }

    cards[0]?.classList.add('seen');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const target = e.target as HTMLElement;
          target.classList.toggle('on', e.isIntersecting);
          if (e.isIntersecting) target.classList.add('seen');
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((c) => io.observe(c));

    let animId: number;
    let lastT = 0;
    const run = (t: number) => {
      const dt = Math.min(64, t - (lastT || t));
      lastT = t;

      for (const s of shots) {
        if (s.held || s.covered || !s.c.classList.contains('on') || !s.dist) continue;
        if (s.wait > 0) {
          s.wait -= dt;
          continue;
        }
        const left = s.dir > 0 ? s.dist - s.pos : s.pos;
        const ease = Math.min(1, 0.3 + left / 160) * Math.min(1, 0.35 + (s.dist - left) / 160);
        s.pos += (s.dir * SPEED * ease * dt) / 1000;
        if (s.pos >= s.dist) {
          s.pos = s.dist;
          s.dir = -1;
          s.wait = REST;
        } else if (s.pos <= 0) {
          s.pos = 0;
          s.dir = 1;
          s.wait = REST;
        }
        s.img.style.transform = `translate3d(0, ${-s.pos.toFixed(1)}px, 0)`;
      }
      animId = requestAnimationFrame(run);
    };
    animId = requestAnimationFrame(run);

    return () => {
      window.removeEventListener('scroll', stackFx);
      window.removeEventListener('resize', onResize);
      io.disconnect();
      cancelAnimationFrame(animId);
    };
  }, [stackRef]);
}


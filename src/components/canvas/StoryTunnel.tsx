'use client';

import React, { useEffect, useRef } from 'react';

export interface StoryTunnelProps {
  progress: number;
}

export function StoryTunnel({ progress }: StoryTunnelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progRef = useRef(progress);

  useEffect(() => {
    progRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let rgb = '26,24,24';

    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
    };

    const readRgb = () => {
      const root = document.documentElement;
      rgb = (getComputedStyle(root).getPropertyValue('--fg-rgb') || '26,24,24').trim();
    };

    size();
    readRgb();

    const RINGS = 16;
    const GAP = 340;
    const FOCAL = 520;
    const R = 620;
    const TICKS = 60;
    const len = RINGS * GAP;

    const dust = Array.from({ length: 70 }, () => ({
      a: Math.random() * Math.PI * 2,
      r: 120 + Math.random() * 760,
      z: Math.random() * RINGS * GAP,
      s: 0.6 + Math.random() * 1.4,
    }));

    let animId: number;
    let t = 0;

    const render = () => {
      t += 0.016;
      const p = progRef.current;
      const root = document.documentElement;
      const reducedM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (window.innerWidth < 768 || reducedM || root.classList.contains('lite')) {
        ctx.clearRect(0, 0, cv.width, cv.height);
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const cx = W * 0.5;
      const cy = H * 0.55;
      const k = Math.min(W, H) / 900;
      const camZ = p * 4 * GAP * 1.6 + t * 18;
      const spin = -p * Math.PI * 1.5 - t * 0.02;

      ctx.lineCap = 'round';

      for (let i = 0; i < RINGS; i++) {
        const z = (((i * GAP - camZ) % len) + len) % len + 60;
        const s = (FOCAL / z) * k;
        const fog = Math.min(1, Math.max(0, (z - 260) / 1100)) * Math.max(0, 1 - z / len);

        if (fog <= 0.01) continue;

        const rr = R * s;
        const rot = spin + i * 0.21;

        // Dial ring
        ctx.strokeStyle = `rgba(${rgb},${(fog * 0.12).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.5, 1.2 * s);
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.stroke();

        // Ticks
        const T = W < 768 ? 36 : TICKS;
        const every = T / 12;

        for (const hour of [false, true]) {
          const l = (hour ? 46 : 18) * s;
          ctx.beginPath();
          for (let j = 0; j < T; j++) {
            if ((j % every === 0) !== hour) continue;
            const a = rot + (j / T) * Math.PI * 2;
            const c = Math.cos(a);
            const d = Math.sin(a);
            ctx.moveTo(cx + c * (rr - l), cy + d * (rr - l));
            ctx.lineTo(cx + c * rr, cy + d * rr);
          }
          ctx.strokeStyle = `rgba(${rgb},${(fog * (hour ? 0.3 : 0.14)).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, (hour ? 3 : 1.4) * s);
          ctx.stroke();
        }

        // Single hand on each dial
        const ha = rot * 3 + i;
        ctx.strokeStyle = `rgba(${rgb},${(fog * 0.16).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.5, 2 * s);
        if (rr < Math.min(W, H) * 0.45) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(ha) * rr * 0.55, cy + Math.sin(ha) * rr * 0.55);
          ctx.stroke();
        }
      }

      // Drifting dust particles
      for (const q of dust) {
        const z = (((q.z - camZ * 1.1) % len) + len) % len + 40;
        const s = (FOCAL / z) * k;
        const fog = Math.min(1, Math.max(0, (z - 300) / 900)) * Math.max(0, 1 - z / len);
        const a = q.a + spin * 0.3;
        ctx.fillStyle = `rgba(${rgb},${(fog * 0.35).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(
          cx + Math.cos(a) * q.r * s,
          cy + Math.sin(a) * q.r * s,
          Math.max(0.4, q.s * s * 2.2),
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    const onResize = () => {
      size();
    };

    window.addEventListener('resize', onResize);
    const observer = new MutationObserver(() => {
      readRgb();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-mode'],
    });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
    };
  }, []);

  return <canvas className="story__bg" ref={canvasRef} aria-hidden="true" />;
}

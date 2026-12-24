'use client';

import React, { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
}

interface GlassCurve {
  id: string;
  basePoints: { x: number; y: number }[];
  amplitudes: number[];
  freqs: number[];
  phases: number[];
  baseWidth: number;
  depth: number;
  rimOpacity: number;
  bodyOpacity: number;
  counterRimOpacity: number;
  isHairline?: boolean;
}

// Ultra-minimal composition: exactly 1 flowing glass ribbon + 1 delicate glass hairline
// Clean negative space, no circular glows, no bubble animations
const GLASS_CURVES: GlassCurve[] = [
  // 1. Primary flowing translucent glass ribbon — gentle diagonal sweep
  {
    id: 'glass-primary',
    basePoints: [
      { x: -0.15, y: 0.82 },
      { x: 0.22, y: 0.70 },
      { x: 0.52, y: 0.52 },
      { x: 0.78, y: 0.38 },
      { x: 1.15, y: 0.26 },
    ],
    amplitudes: [12, 16, 20, 15, 10],
    freqs: [0.00025, 0.00032, 0.00024, 0.0003, 0.00022],
    phases: [0, 1.4, 2.8, 4.2, 5.5],
    baseWidth: 50,
    depth: 0.65,
    rimOpacity: 0.5,
    bodyOpacity: 0.12,
    counterRimOpacity: 0.18,
  },
  // 2. Ultra-fine glass hairline filament — delicate companion curve
  {
    id: 'glass-hairline',
    basePoints: [
      { x: -0.12, y: 0.77 },
      { x: 0.26, y: 0.66 },
      { x: 0.55, y: 0.48 },
      { x: 0.80, y: 0.34 },
      { x: 1.16, y: 0.22 },
    ],
    amplitudes: [10, 14, 18, 12, 8],
    freqs: [0.00028, 0.00035, 0.00026, 0.00032, 0.00024],
    phases: [0.6, 2.0, 3.4, 4.8, 6.0],
    baseWidth: 1.25,
    depth: 0.8,
    rimOpacity: 0.55,
    bodyOpacity: 0,
    counterRimOpacity: 0,
    isHairline: true,
  },
];

/**
 * Catmull-Rom spline interpolation for silky smooth organic curvature
 */
function getSplinePoint(points: Point[], t: number): Point {
  const n = points.length;
  if (n === 0) return { x: 0, y: 0 };
  if (n === 1) return points[0];

  const p = (n - 1) * t;
  const i = Math.floor(p);
  const u = p - i;

  const p0 = points[Math.max(0, i - 1)];
  const p1 = points[i];
  const p2 = points[Math.min(n - 1, i + 1)];
  const p3 = points[Math.min(n - 1, i + 2)];

  const u2 = u * u;
  const u3 = u2 * u;

  const x =
    0.5 *
    (2 * p1.x +
      (-p0.x + p2.x) * u +
      (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * u2 +
      (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * u3);

  const y =
    0.5 *
    (2 * p1.y +
      (-p0.y + p2.y) * u +
      (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * u2 +
      (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * u3);

  return { x, y };
}

export function GlassRibbons() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      targetMouseX = (e.clientX - halfW) / halfW;
      targetMouseY = (e.clientY - halfH) / halfH;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const resize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    resize();
    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(canvas);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = (time: number) => {
      if (!isVisible || width <= 0 || height <= 0) {
        animId = requestAnimationFrame(render);
        return;
      }

      // Smooth mouse parallax damping
      currentMouseX += (targetMouseX - currentMouseX) * 0.035;
      currentMouseY += (targetMouseY - currentMouseY) * 0.035;

      const isDark = document.documentElement.dataset.mode === 'dark';

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const SAMPLES = 64;

      GLASS_CURVES.forEach((curve) => {
        // Calculate smooth wave coordinates
        const ctrlPoints: Point[] = curve.basePoints.map((bp, i) => {
          const amp = curve.amplitudes[i] || 12;
          const freq = curve.freqs[i] || 0.00025;
          const phase = curve.phases[i] || 0;

          const waveY =
            Math.sin(time * freq + phase) * amp +
            Math.cos(time * (freq * 0.7) + phase * 1.2) * (amp * 0.25);

          const waveX = Math.cos(time * (freq * 0.5) + phase) * (amp * 0.25);

          const parallaxX = currentMouseX * curve.depth * 24;
          const parallaxY = currentMouseY * curve.depth * 16;

          return {
            x: bp.x * width + waveX + parallaxX,
            y: bp.y * height + waveY + parallaxY,
          };
        });

        const spine: Point[] = [];
        for (let s = 0; s <= SAMPLES; s++) {
          spine.push(getSplinePoint(ctrlPoints, s / SAMPLES));
        }

        // Single razor-crisp hairline glass curve
        if (curve.isHairline) {
          ctx.beginPath();
          ctx.moveTo(spine[0].x, spine[0].y);
          for (let s = 1; s <= SAMPLES; s++) {
            ctx.lineTo(spine[s].x, spine[s].y);
          }

          const strokeGrad = ctx.createLinearGradient(0, 0, width, height * 0.7);
          if (isDark) {
            strokeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.02)');
            strokeGrad.addColorStop(0.3, `rgba(255, 255, 255, ${curve.rimOpacity * 0.5})`);
            strokeGrad.addColorStop(0.7, `rgba(255, 255, 255, ${curve.rimOpacity * 0.7})`);
            strokeGrad.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
          } else {
            strokeGrad.addColorStop(0, 'rgba(30, 26, 22, 0.04)');
            strokeGrad.addColorStop(0.3, `rgba(20, 18, 16, ${curve.rimOpacity * 0.75})`);
            strokeGrad.addColorStop(0.7, `rgba(38, 34, 30, ${curve.rimOpacity * 0.85})`);
            strokeGrad.addColorStop(1, 'rgba(30, 26, 22, 0.04)');
          }

          ctx.lineWidth = curve.baseWidth;
          ctx.strokeStyle = strokeGrad;
          ctx.stroke();
          return;
        }

        // Translucent glass ribbon volume
        const topPoints: Point[] = [];
        const botPoints: Point[] = [];

        for (let s = 0; s <= SAMPLES; s++) {
          const pt = spine[s];
          const prev = spine[Math.max(0, s - 1)];
          const next = spine[Math.min(SAMPLES, s + 1)];

          const tx = next.x - prev.x;
          const ty = next.y - prev.y;
          const len = Math.hypot(tx, ty) || 1;
          const nx = -ty / len;
          const ny = tx / len;

          const taperFactor = Math.sin((s / SAMPLES) * Math.PI);
          const w = curve.baseWidth * (0.3 + 0.7 * Math.pow(taperFactor, 0.65));
          const halfW = w / 2;

          topPoints.push({ x: pt.x + nx * halfW, y: pt.y + ny * halfW });
          botPoints.push({ x: pt.x - nx * halfW, y: pt.y - ny * halfW });
        }

        // 1. Frosted Translucent Glass Body Fill
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(topPoints[0].x, topPoints[0].y);
        for (let s = 1; s <= SAMPLES; s++) ctx.lineTo(topPoints[s].x, topPoints[s].y);
        for (let s = SAMPLES; s >= 0; s--) ctx.lineTo(botPoints[s].x, botPoints[s].y);
        ctx.closePath();

        const midTop = topPoints[Math.floor(SAMPLES * 0.5)];
        const midBot = botPoints[Math.floor(SAMPLES * 0.5)];
        const glassGrad = ctx.createLinearGradient(midTop.x, midTop.y, midBot.x, midBot.y);

        if (isDark) {
          glassGrad.addColorStop(0, `rgba(255, 255, 255, ${curve.bodyOpacity * 0.4})`);
          glassGrad.addColorStop(0.5, `rgba(255, 255, 255, ${curve.bodyOpacity * 0.12})`);
          glassGrad.addColorStop(1, 'rgba(20, 18, 18, 0)');
        } else {
          glassGrad.addColorStop(0, `rgba(32, 28, 24, ${curve.bodyOpacity * 0.5})`);
          glassGrad.addColorStop(0.35, `rgba(45, 40, 35, ${curve.bodyOpacity * 0.35})`);
          glassGrad.addColorStop(0.75, `rgba(60, 54, 48, ${curve.bodyOpacity * 0.2})`);
          glassGrad.addColorStop(1, `rgba(32, 28, 24, ${curve.bodyOpacity * 0.45})`);
        }

        ctx.fillStyle = glassGrad;
        ctx.fill();
        ctx.restore();

        // 2. Specular Top Hairline (Subtle Refraction Rim)
        ctx.beginPath();
        ctx.moveTo(topPoints[0].x, topPoints[0].y);
        for (let s = 1; s <= SAMPLES; s++) ctx.lineTo(topPoints[s].x, topPoints[s].y);

        const topEdgeGrad = ctx.createLinearGradient(
          topPoints[0].x,
          topPoints[0].y,
          topPoints[SAMPLES].x,
          topPoints[SAMPLES].y
        );

        if (isDark) {
          topEdgeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.03)');
          topEdgeGrad.addColorStop(0.25, `rgba(255, 255, 255, ${curve.rimOpacity * 0.6})`);
          topEdgeGrad.addColorStop(0.65, `rgba(255, 255, 255, ${curve.rimOpacity * 0.85})`);
          topEdgeGrad.addColorStop(1, 'rgba(255, 255, 255, 0.03)');
        } else {
          topEdgeGrad.addColorStop(0, 'rgba(30, 26, 22, 0.06)');
          topEdgeGrad.addColorStop(0.25, `rgba(22, 20, 18, ${curve.rimOpacity * 0.85})`);
          topEdgeGrad.addColorStop(0.65, `rgba(15, 13, 12, ${curve.rimOpacity * 0.95})`);
          topEdgeGrad.addColorStop(0.9, `rgba(35, 30, 26, ${curve.rimOpacity * 0.6})`);
          topEdgeGrad.addColorStop(1, 'rgba(30, 26, 22, 0.05)');
        }

        ctx.lineWidth = 1.25;
        ctx.strokeStyle = topEdgeGrad;
        ctx.stroke();

        // 3. Ambient Bottom Hairline (Soft Counter-rim)
        ctx.beginPath();
        ctx.moveTo(botPoints[0].x, botPoints[0].y);
        for (let s = 1; s <= SAMPLES; s++) ctx.lineTo(botPoints[s].x, botPoints[s].y);

        const botEdgeGrad = ctx.createLinearGradient(
          botPoints[0].x,
          botPoints[0].y,
          botPoints[SAMPLES].x,
          botPoints[SAMPLES].y
        );

        if (isDark) {
          botEdgeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.01)');
          botEdgeGrad.addColorStop(0.5, `rgba(255, 255, 255, ${curve.counterRimOpacity * 0.5})`);
          botEdgeGrad.addColorStop(1, 'rgba(255, 255, 255, 0.01)');
        } else {
          botEdgeGrad.addColorStop(0, 'rgba(35, 30, 26, 0.03)');
          botEdgeGrad.addColorStop(0.4, `rgba(30, 26, 22, ${curve.counterRimOpacity * 1.2})`);
          botEdgeGrad.addColorStop(0.8, `rgba(45, 40, 36, ${curve.counterRimOpacity * 0.8})`);
          botEdgeGrad.addColorStop(1, 'rgba(35, 30, 26, 0.03)');
        }

        ctx.lineWidth = 1.0;
        ctx.strokeStyle = botEdgeGrad;
        ctx.stroke();
      });

      ctx.restore();

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero__glass"
      aria-hidden="true"
    />
  );
}

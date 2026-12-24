'use client';

import React, { useEffect } from 'react';

export interface LiquidRevealProps {
  stageRef: React.RefObject<HTMLDivElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  colourSrc: string;
}

export function LiquidReveal({ stageRef, canvasRef, colourSrc }: LiquidRevealProps) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const baseImg = stage.querySelector('img') as HTMLImageElement | null;
    if (!baseImg) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mk = (): [HTMLCanvasElement, CanvasRenderingContext2D] => {
      const c = document.createElement('canvas');
      return [c, c.getContext('2d')!];
    };

    const [bwC, bwX] = mk();
    const [colC, colX] = mk();
    const [mask, mX] = mk();
    const [tmp, tX] = mk();

    const bwImg = new Image();
    const colImg = new Image();

    bwImg.src = baseImg.currentSrc || baseImg.src;
    colImg.src = colourSrc;

    let W = 1;
    let H = 1;
    const brushRadius = 135;
    let radius = brushRadius * dpr;
    const points: { x: number; y: number }[] = [];
    let last: { x: number; y: number } | null = null;
    let idle = 999;
    let running = false;
    let showing = false;

    function fitDraw(x: CanvasRenderingContext2D, img: HTMLImageElement) {
      x.clearRect(0, 0, W, H);
      if (!img.naturalWidth) return;
      const s = Math.min(W / img.naturalWidth, H / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      x.drawImage(img, (W - dw) / 2, H - dh, dw, dh);
    }

    function measure() {
      if (!stage || !canvas) return;
      const r = stage.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width * dpr));
      H = Math.max(1, Math.round(r.height * dpr));

      for (const c of [canvas, bwC, colC, mask, tmp]) {
        c.width = W;
        c.height = H;
      }
      radius = brushRadius * dpr;
      fitDraw(bwX, bwImg);
      fitDraw(colX, colImg);
      hide();
    }

    bwImg.onload = () => fitDraw(bwX, bwImg);
    colImg.onload = () => fitDraw(colX, colImg);

    function stamp(x: number, y: number) {
      const g = mX.createRadialGradient(x, y, 0, x, y, radius);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.55, 'rgba(255,255,255,.82)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      mX.globalCompositeOperation = 'source-over';
      mX.fillStyle = g;
      mX.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }

    function render() {
      if (!ctx) return;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(bwC, 0, 0);

      ctx.globalCompositeOperation = 'destination-out';
      ctx.drawImage(mask, 0, 0); // bw · (1 − mask)

      tX.globalCompositeOperation = 'source-over';
      tX.clearRect(0, 0, W, H);
      tX.drawImage(colC, 0, 0);

      tX.globalCompositeOperation = 'destination-in';
      tX.drawImage(mask, 0, 0); // colour · mask

      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(tmp, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
    }

    function show() {
      if (!showing && baseImg) {
        showing = true;
        render();
        baseImg.style.visibility = 'hidden';
      }
    }

    function hide() {
      showing = false;
      if (baseImg) baseImg.style.visibility = '';
      if (ctx) ctx.clearRect(0, 0, W, H);
      mX.clearRect(0, 0, W, H);
    }

    function frame() {
      const drawing = points.length > 0;
      if (drawing) idle = 0;
      else idle++;

      if (idle >= 140) {
        hide();
        running = false;
        return;
      }

      const decay = 0.016;
      const fade = drawing ? decay : Math.min(decay + idle * 0.0035, 0.45);
      mX.globalCompositeOperation = 'destination-out';
      mX.fillStyle = `rgba(0,0,0,${fade})`;
      mX.fillRect(0, 0, W, H);

      if (drawing) {
        for (const p of points) stamp(p.x, p.y);
        points.length = 0;
      }
      render();
      show();
      requestAnimationFrame(frame);
    }

    const addPoint = (clientX: number, clientY: number) => {
      if (!colImg.naturalWidth || !bwImg.naturalWidth) return;
      const r = stage.getBoundingClientRect();
      const x = (clientX - r.left) * dpr;
      const y = (clientY - r.top) * dpr;

      if (x < -radius || y < -radius || x > W + radius || y > H + radius) {
        last = null;
        return;
      }

      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const dist = Math.hypot(dx, dy);
        const step = Math.max(radius * 0.3, 1);
        const n = Math.min(Math.ceil(dist / step), 60);
        for (let i = 1; i <= n; i++) {
          points.push({ x: last.x + (dx * i) / n, y: last.y + (dy * i) / n });
        }
      } else {
        points.push({ x, y });
      }
      last = { x, y };

      if (!running) {
        running = true;
        idle = 0;
        requestAnimationFrame(frame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      addPoint(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      addPoint(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        addPoint(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        addPoint(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onEnd = () => {
      last = null;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    stage.addEventListener('touchmove', onTouchMove, { passive: true });
    stage.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    window.addEventListener('pointerup', onEnd, { passive: true });

    // Initial greeting reveal pulse for mobile screens
    const isMobile = window.matchMedia('(max-width: 1023.98px)').matches;
    if (isMobile) {
      setTimeout(() => {
        const rect = stage.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.42;
          addPoint(cx, cy);
        }
      }, 900);
    }

    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    measure();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('touchmove', onTouchMove);
      stage.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onEnd);
      window.removeEventListener('pointerup', onEnd);
      ro.disconnect();
    };
  }, [stageRef, canvasRef, colourSrc]);

  return null;
}

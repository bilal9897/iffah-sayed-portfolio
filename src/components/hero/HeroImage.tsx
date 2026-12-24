'use client';

import React, { useRef } from 'react';
import { LiquidReveal } from './LiquidReveal';

export function HeroImage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  return (
    <div className="fig" id="fig" ref={stageRef}>
      <picture style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <source
          media="(max-width: 1023.98px)"
          srcSet="/images/profile/iffah-sayed-portrait.webp"
        />
        <img
          id="figBase"
          src="/images/profile/iffah-sayed-hero.webp"
          alt="Portrait of Iffah Sayed — Data Analytics, Cybersecurity and Project Coordination"
          width={768}
          height={1024}
          decoding="async"
          fetchPriority="high"
          draggable={false}
          className="fig__img"
        />
      </picture>
      <canvas id="figCanvas" ref={canvasRef} aria-hidden="true" />
      <LiquidReveal
        stageRef={stageRef}
        canvasRef={canvasRef}
        colourSrc="/images/profile/iffah-sayed-portrait.webp"
      />
    </div>
  );
}

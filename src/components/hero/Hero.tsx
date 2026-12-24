'use client';

import React from 'react';
import { HeroImage } from './HeroImage';
import { FlipCalendar } from './FlipCalendar';
import { CTA } from './CTA';
import { GlassRibbons } from './GlassRibbons';

export interface HeroProps {
  onOpenContact: () => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__vig" aria-hidden="true" />
      <GlassRibbons />

      <div className="hero__stage">
        <HeroImage />
      </div>

      <div className="shell hero__content">
        <div className="hero__left">
          <p className="eyebrow rv" style={{ ['--d' as string]: '160ms' }}>
            Data Analytics · Cybersecurity · Project Coordination · UAE
          </p>

          <h1 className="h1">
            <span>
              <span className="line">
                <span style={{ ['--d' as string]: '250ms' }}>
                  <span className="hero-cursive-name">Iffah Sayed</span>
                </span>
              </span>
              <span className="line">
                <span className="soft hero-cursive-sub" style={{ ['--d' as string]: '370ms' }}>
                  Turning data into insights
                </span>
              </span>
              <span className="cal-line">
                <FlipCalendar />
                <span className="sr-only">
                  Data Analytics, Cybersecurity, Digital Forensics, and Project Coordination
                </span>
              </span>
            </span>
          </h1>

          <div
            className="hero__desc rv"
            style={{
              ['--d' as string]: '480ms',
              maxWidth: '580px',
              margin: '6px 0 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}
          >
            <p
              style={{
                fontSize: '1.06rem',
                fontWeight: 600,
                lineHeight: 1.48,
                letterSpacing: '-0.015em',
                color: 'var(--foreground)',
              }}
            >
              Turning data into insights, technology into solutions, and ideas into organised execution.
            </p>
            <p
              style={{
                fontSize: '0.95rem',
                lineHeight: 1.62,
                color: 'var(--muted)',
              }}
            >
              I am a BCA graduate specialising in Cybersecurity, Digital Forensics and Data Science, working at the intersection of technology, analysis and business operations in the United Arab Emirates.
            </p>
          </div>

          <CTA onOpenContact={onOpenContact} />
        </div>
      </div>

      <div className="shell hero__bar rv">
        <span>BCA · Cybersecurity, Digital Forensics &amp; Data Science</span>
        <span className="mid">United Arab Emirates · Analytics &amp; Coordination</span>
        <span className="scroll">
          Scroll to explore <i aria-hidden="true">↓</i>
        </span>
      </div>
    </section>
  );
}

'use client';

import React, { useEffect, useRef } from 'react';
import { SKILLS } from '@/lib/constants';

export function FlipCalendar() {
  const leafRef = useRef<HTMLSpanElement>(null);
  const faceRef = useRef<HTMLSpanElement>(null);
  const underRef = useRef<HTMLSpanElement>(null);
  const rearRef = useRef<HTMLSpanElement>(null);
  const calRef = useRef<HTMLSpanElement>(null);
  const bodyRef = useRef<HTMLSpanElement>(null);
  const ringsRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);

  const n = SKILLS.length;

  useEffect(() => {
    const cal = calRef.current;
    const body = bodyRef.current;
    const rings = ringsRef.current;
    const measure = measureRef.current;
    const leaf = leafRef.current;
    const face = faceRef.current;
    const rear = rearRef.current;
    const under = underRef.current;

    if (!cal || !body || !rings || !measure || !leaf || !face || !rear || !under) return;

    const elCal = cal;
    const elBody = body;
    const elRings = rings;
    const elMeasure = measure;
    const elLeaf = leaf;
    const elFace = face;
    const elRear = rear;
    const elUnder = under;

    const HOLD = 1700;
    const FLIP = 1250;
    let idx = 0;
    let timer: NodeJS.Timeout;
    let resizeTimer: NodeJS.Timeout;
    let flipping = false;

    const paint = (page: HTMLElement, k: number) => {
      const word = page.querySelector<HTMLElement>('.cal__word');
      const no = page.querySelector<HTMLElement>('.cal__no');
      if (word) word.textContent = SKILLS[k];
      if (no) no.textContent = `${String(k + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    };

    paint(elFace, 0);
    paint(elUnder, 1);

    // size the page to the longest skill, shrink the whole calendar if the column is too narrow
    function fit() {
      elCal.style.fontSize = '';
      const fs = parseFloat(getComputedStyle(elCal).fontSize) || 16;
      let max = 0;
      for (const w of SKILLS) {
        elMeasure.textContent = w;
        max = Math.max(max, elMeasure.getBoundingClientRect().width);
      }
      const wEm = max / fs + 0.8 + 0.06; // word + side padding
      elBody.style.setProperty('--cal-w', wEm.toFixed(3) + 'em');
      elCal.style.setProperty('--cal-w', wEm.toFixed(3) + 'em');

      const h1 = elCal.closest('.h1') || elCal.parentElement;
      if (h1) {
        const avail = h1.getBoundingClientRect().width - fs * 0.25;
        const need = wEm * fs;
        if (need > avail && avail > 0) {
          elCal.style.fontSize = (fs * avail / need).toFixed(2) + 'px';
        }
      }

      // spiral rings + punched holes, spaced roughly every 0.62em
      const count = Math.max(5, Math.round((wEm - 0.64) / 0.7) + 1);
      elRings.innerHTML = '<i></i>'.repeat(count);
      elCal.querySelectorAll('.cal__holes').forEach((h) => {
        (h as HTMLElement).innerHTML = '<i></i>'.repeat(count);
      });
    }

    fit();
    if (document.fonts?.ready) {
      document.fonts.ready.then(fit);
    }

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(fit, 120);
    };
    window.addEventListener('resize', onResize);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function flip() {
      if (document.hidden) {
        timer = setTimeout(flip, 600);
        return;
      }
      flipping = true;
      const next = (idx + 1) % n;

      if (reduced) {
        idx = next;
        paint(elFace, idx);
        paint(elUnder, (idx + 1) % n);
        flipping = false;
        timer = setTimeout(flip, HOLD + 700);
        return;
      }

      const timing: KeyframeAnimationOptions = {
        duration: FLIP,
        easing: 'cubic-bezier(.5,.05,.2,1)',
        fill: 'forwards',
      };

      elFace.animate(
        [
          { opacity: 1 },
          { opacity: 1, offset: 0.285 },
          { opacity: 0, offset: 0.295 },
          { opacity: 0 },
        ],
        { duration: FLIP, easing: 'linear', fill: 'forwards' }
      );

      // the back of the page catches the light as it comes over the top, then falls into shadow as it drops behind the stack
      elRear.animate(
        [
          { filter: 'brightness(1)' },
          { filter: 'brightness(1.02)', offset: 0.29 },
          { filter: 'brightness(.96)', offset: 0.45 },
          { filter: 'brightness(.9)' },
        ],
        { duration: FLIP, easing: 'linear', fill: 'forwards' }
      );

      const a = elLeaf.animate(
        [
          { transform: 'translateZ(.004em) rotateX(0deg)' },
          { transform: 'translateZ(.004em) rotateX(352deg)' },
        ],
        timing
      );

      const faceShade = elFace.querySelector<HTMLElement>('.cal__shade');
      const underShade = elUnder.querySelector<HTMLElement>('.cal__shade');

      if (faceShade) {
        faceShade.animate(
          [
            { opacity: 0 },
            { opacity: 0.45, offset: 0.2 },
            { opacity: 0, offset: 0.275 },
            { opacity: 0 },
          ],
          { duration: FLIP, easing: 'linear', fill: 'forwards' }
        );
      }

      if (underShade) {
        underShade.animate(
          [{ opacity: 0.7 }, { opacity: 0 }],
          { duration: FLIP * 0.9, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'forwards' }
        );
      }

      a.onfinish = () => {
        idx = next;
        paint(elFace, idx); // the leaf now shows what was underneath
        elLeaf.getAnimations({ subtree: true }).forEach((x) => x.cancel());
        elCal.querySelectorAll<HTMLElement>('.cal__shade').forEach((sh) => {
          sh.getAnimations().forEach((x) => x.cancel());
        });
        paint(elUnder, (idx + 1) % n); // and the next skill waits below
        flipping = false;
        timer = setTimeout(flip, HOLD);
      };
    }

    timer = setTimeout(flip, 1300);

    return () => {
      clearTimeout(timer);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, [n]);

  const initialHoles = Array.from({ length: 10 }).map((_, i) => <i key={i} />);

  return (
    <span className="cal rv" id="cal" ref={calRef} style={{ ['--d' as string]: '520ms' }}>
      <span className="cal__body" ref={bodyRef}>
        <span className="cal__stand" />
        <span className="cal__stack">
          <span className="cal__back">
            <span className="cal__holes">{initialHoles}</span>
          </span>

          {/* Under page */}
          <span className="cal__page" data-under ref={underRef}>
            <span className="cal__holes">{initialHoles}</span>
            <span className="cal__word">{SKILLS[1]}</span>
            <span className="cal__no">
              02 / {String(n).padStart(2, '0')}
            </span>
            <span className="cal__shade" />
          </span>

          {/* Active leaf */}
          <span className="cal__leaf" ref={leafRef}>
            <span className="cal__face" ref={faceRef}>
              <span className="cal__holes">{initialHoles}</span>
              <span className="cal__word">{SKILLS[0]}</span>
              <span className="cal__no">
                01 / {String(n).padStart(2, '0')}
              </span>
              <span className="cal__shade" />
            </span>
            <span className="cal__rear" ref={rearRef}>
              <span className="cal__holes">{initialHoles}</span>
            </span>
          </span>
        </span>
        <span className="cal__rings" ref={ringsRef}>
          {initialHoles}
        </span>
      </span>
      <span className="cal__measure" ref={measureRef} />
    </span>
  );
}

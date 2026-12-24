'use client';

import React, { useState, useEffect, useRef } from 'react';
import { STORY_CHAPTERS } from '@/lib/constants';
import { StoryTunnel } from '@/components/canvas/StoryTunnel';

export function StorySection() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const sec = sectionRef.current;
    const line = lineRef.current;
    const list = listRef.current;
    if (!sec || !line || !list) return;

    const chs = Array.from(list.querySelectorAll<HTMLLIElement>('.ch'));
    const N = chs.length;

    const handleScroll = () => {
      const lr = line.getBoundingClientRect();
      const mid = window.innerHeight * 0.5;

      const firstY = chs[0]?.offsetTop || 0;
      const lastY = chs[N - 1]?.offsetTop || 0;

      const y = Math.min(lastY, Math.max(firstY, mid - lr.top));
      const p = (y - firstY) / Math.max(1, lastY - firstY);

      setProgress(p);
      sec.style.setProperty('--p', p.toFixed(4));
      sec.style.setProperty('--warm', p.toFixed(3));

      let activeIdx = 0;
      for (let k = 0; k < N; k++) {
        if (lr.top + chs[k].offsetTop < mid + 40) {
          activeIdx = k;
        }
      }

      setActiveChapter(activeIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cur = STORY_CHAPTERS[activeChapter] || STORY_CHAPTERS[0];
  const digits = cur.year.split('');

  return (
    <section
      id="about"
      className={`story ${activeChapter === 0 ? 'is-now' : ''}`}
      ref={sectionRef}
      aria-labelledby="storyTitle"
      data-ch={activeChapter}
      style={{ ['--n' as string]: STORY_CHAPTERS.length }}
    >
      <div className="story__amb" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </div>

      <div className="story__track">
        <div className="story__pin">
          <div className="shell story__stage">
            <div className="story__clock">
              <StoryTunnel progress={progress} />

              <p className="eyebrow">Experience &amp; Education Timeline</p>
              <h2 className="story__h" id="storyTitle">
                Structured analysis &amp; organised execution.
              </h2>

              <div className="story__yr" aria-hidden="true">
                {digits.map((d, k) => (
                  <span className="dg" key={k}>
                    <span
                      className="dg__c"
                      style={{ ['--d' as string]: d }}
                    >
                      <i>0</i><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i>
                    </span>
                  </span>
                ))}
              </div>

              <p className="story__when" aria-hidden="true">
                {cur.when}
              </p>

              <div className="story__meter" aria-hidden="true">
                <svg
                  aria-hidden="true"
                  focusable="false"
                  className="story__rw"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7" />
                  <path d="M3 4v5h5" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span className="story__count">
                  {String(activeChapter + 1).padStart(2, '0')}
                </span>
                <span className="story__of">
                  / {String(STORY_CHAPTERS.length).padStart(2, '0')}
                </span>
                <i className="story__bar">
                  <b style={{ transform: `scaleX(${((activeChapter + 1) / STORY_CHAPTERS.length).toFixed(2)})` }} />
                </i>
              </div>
            </div>

            <div className="story__line" ref={lineRef}>
              <span className="story__rail" aria-hidden="true" />
              <span className="story__ttrack" aria-hidden="true">
                <span className="story__tail" />
              </span>
              <span
                className="story__dtrack"
                aria-hidden="true"
                style={{ top: `${(progress * 100).toFixed(2)}%` }}
              >
                <span className="story__dot" />
              </span>

              <ol className="story__list" ref={listRef}>
                {STORY_CHAPTERS.map((ch, idx) => (
                  <li
                    key={idx}
                    className={`ch ${idx === activeChapter ? 'on' : ''} ${ch.isNow ? 'ch--now' : ''}`}
                    data-y={ch.year}
                    data-when={ch.when}
                  >
                    <p className="ch__date">{ch.when}</p>
                    <h3 className="ch__t">{ch.title}</h3>
                    <p className="ch__org">{ch.org}</p>
                    <ul className="ch__b">
                      {ch.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

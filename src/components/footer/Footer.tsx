'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { HeroClock } from '@/components/hero/HeroClock';
import { CONTACT_EMAIL, SOCIAL_LINKS, LOCATION_LABEL } from '@/lib/constants';
import { scrollToSection } from '@/lib/utils';

export interface FooterProps {
  onOpenContact?: () => void;
}

export function Footer(_props: FooterProps) {
  const [year, setYear] = useState('2026');
  const [isFunOpen, setIsFunOpen] = useState(false);
  const [friendName, setFriendName] = useState('');
  const [matchedBilal, setMatchedBilal] = useState(false);
  const [tryHint, setTryHint] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  useEffect(() => {
    if (isFunOpen && !matchedBilal) {
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [isFunOpen, matchedBilal]);

  const openFunPrompt = () => {
    setFriendName('');
    setMatchedBilal(false);
    setTryHint('');
    setIsFunOpen(true);
  };

  const handleFriendSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = friendName.trim();
    if (!cleaned) {
      setTryHint('Please type a name first.');
      return;
    }
    if (cleaned.toLowerCase() === 'bilal') {
      setTryHint('');
      setMatchedBilal(true);
    } else {
      setMatchedBilal(false);
      setTryHint('Hint: try typing Bilal!');
    }
  };

  return (
    <>
      <div className="sfw">
        <footer className="sf" id="contact-footer" aria-labelledby="sfTitle">
          <div className="sf__in">
            <p className="sf__eye">
              <i />United Arab Emirates · Open to Opportunities
            </p>

            <h2 className="sf__h" id="sfTitle">
              Let&apos;s connect and
              <span>collaborate.</span>
            </h2>

            <p className="sf__p">
              Seeking opportunities across the UAE in Data Analytics, Business Intelligence, Cybersecurity Awareness, and Project Coordination — combining technical clarity with structured execution.
            </p>

            <div className="sf__cta">
              <a
                className="sf__btn"
                href={SOCIAL_LINKS.resume}
                download="Iffah_Sayed_Resume.pdf"
              >
                Download Resume{' '}
                <b>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </b>
              </a>

              <button
                className="sf__ghost"
                type="button"
                onClick={() => scrollToSection('works')}
              >
                Explore My Work
              </button>

              <button
                className="sf__pink"
                type="button"
                onClick={openFunPrompt}
              >
                ✦ Just for Fun
              </button>
            </div>

            <div className="sf__cols">
              <div className="sf__col--hide-mobile">
                <h3>Disciplines</h3>
                <ul className="work">
                  <li>
                    <Link href="/data-analytics/">Data Analytics &amp; BI</Link>
                  </li>
                  <li>
                    <Link href="/cybersecurity/">Cybersecurity &amp; Forensics</Link>
                  </li>
                  <li>
                    <Link href="/experience/">Project &amp; Operations</Link>
                  </li>
                  <li>
                    <Link href="/web-development/">Web &amp; Digital Platforms</Link>
                  </li>
                  <li>
                    <Link href="/resume/">Interactive Resume &amp; CV</Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3>Connect</h3>
                <ul>
                  <li>
                    <a
                      href={SOCIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Visit Iffah Sayed LinkedIn profile"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}
                    >
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                      <span>LinkedIn (/in/iffahsayed)</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      aria-label={`Send email to ${CONTACT_EMAIL}`}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}
                    >
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <span>{CONTACT_EMAIL}</span>
                    </a>
                  </li>
                  <li>
                    <span
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', opacity: 0.85 }}
                    >
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>{LOCATION_LABEL}</span>
                    </span>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.resume}
                      download="Iffah_Sayed_Resume.pdf"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}
                    >
                      <span>Download Resume PDF ↓</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="sf__col--hide-mobile">
                <h3>Profile</h3>
                <ul className="work">
                  <li>
                    <Link href="/#about">Experience Timeline</Link>
                  </li>
                  <li>
                    <Link href="/resume/">Skills &amp; Certifications</Link>
                  </li>
                  <li>
                    <Link href="/data-analytics/salesinsight/">Project 01 · SalesInsight</Link>
                  </li>
                  <li>
                    <Link href="/privacy/">Privacy Policy</Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="sf__bar">
              <HeroClock />
              <p className="sf__copy">
                © <span>{year}</span> Iffah Sayed · United Arab Emirates
              </p>
            </div>
          </div>
        </footer>
      </div>

      {isFunOpen && (
        <div
          className="modal open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="funCardTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsFunOpen(false);
          }}
        >
          <div className="modal__panel" style={{ maxWidth: '28rem' }}>
            <button
              type="button"
              className="x-btn"
              onClick={() => setIsFunOpen(false)}
              aria-label="Close card"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 4l16 16M20 4 4 20" />
              </svg>
            </button>

            {!matchedBilal ? (
              <>
                <div className="mhead">
                  <div className="mhead__tag">
                    <span className="mhead__dot" style={{ background: '#ec4899' }} />
                    <span className="mhead__eyebrow">Quick Question</span>
                  </div>
                  <h2 className="mhead__title" id="funCardTitle">
                    Tell your friend name
                  </h2>
                </div>

                <form className="mform" onSubmit={handleFriendSubmit} noValidate>
                  <div className={`mfield ${tryHint ? 'mfield--err' : ''}`}>
                    <label className="mfield__lbl" htmlFor="fun-friend-name">
                      <span>Friend&apos;s Name</span>
                    </label>
                    <div className="mfield__box">
                      <input
                        ref={inputRef}
                        id="fun-friend-name"
                        type="text"
                        className="mfield__input"
                        value={friendName}
                        onChange={(e) => {
                          setFriendName(e.target.value);
                          if (tryHint) setTryHint('');
                        }}
                        placeholder="Type your friend's name..."
                      />
                    </div>
                    {tryHint && <span className="mfield__msg">{tryHint}</span>}
                  </div>

                  <button
                    type="submit"
                    className="sf__pink"
                    style={{ width: '100%', height: '3rem' }}
                  >
                    Open Card
                  </button>
                </form>
              </>
            ) : (
              <div
                style={{
                  textAlign: 'center',
                  padding: '1.6rem 1.25rem',
                  borderRadius: '18px',
                  background: 'linear-gradient(145deg, rgba(236, 72, 153, 0.14), rgba(219, 39, 119, 0.08))',
                  border: '1px solid rgba(236, 72, 153, 0.35)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.85rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'ui-monospace, Menlo, monospace',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#db2777',
                  }}
                >
                  heyy don
                </span>
                <h2
                  id="funCardTitle"
                  style={{
                    fontSize: 'clamp(1.25rem, 3.2vw, 1.55rem)',
                    fontWeight: 700,
                    lineHeight: 1.38,
                    margin: 0,
                  }}
                >
                  Assalamualikum don boor ho gya tha banate portfolio is liye ye add kiya
                </h2>
                <button
                  type="button"
                  className="sf__pink"
                  style={{ height: '2.65rem', padding: '0 1.5rem', marginTop: '0.35rem' }}
                  onClick={() => setIsFunOpen(false)}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { WEB_PROJECTS } from '../data/web-projects';
import { WebProjectCard } from './WebProjectCard';
import { useWebStackAnimation } from '../hooks/useWebStackAnimation';
import { Navbar } from '@/components/navbar/Navbar';
import { ContactModal } from '@/components/modal/ContactModal';

export function WebDevelopmentRoom() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const stackRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useWebStackAnimation(stackRef);

  return (
    <div className="room-web-dev">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <Link href="/#works" className="backd show" aria-label="Back to domain doors">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        <span>Back to domains</span>
      </Link>

      <main id="main" className="wrap">
        <section className="intro">
          <h1>Web &amp; Digital Platforms</h1>
          <div>
            <p>
              Corporate UAE digital presence associated with Analyst International FZE alongside academic web platform work on Farm Hub — focusing on structured workflows, documentation and business clarity.
            </p>
            <span className="count">{WEB_PROJECTS.length} FEATURED PLATFORMS</span>
          </div>
        </section>

        <section className="stack" id="stack" ref={stackRef} aria-label="Digital Platforms">
          {WEB_PROJECTS.map((project, idx) => (
            <WebProjectCard key={project.id} project={project} index={idx} />
          ))}
        </section>
      </main>

      <div className="sfw">
        <footer className="sf" id="contact-footer" ref={footerRef}>
          <div className="sf__in">
            <p className="sf__eye">
              <i />United Arab Emirates
            </p>
            <h2 className="sf__h">Explore More Disciplines</h2>
            <Link href="/data-analytics/" className="sf__btn">
              <span>View Data Analytics</span>
            </Link>
          </div>
        </footer>
      </div>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}

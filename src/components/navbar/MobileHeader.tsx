'use client';

import React from 'react';
import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/constants';

export interface MobileHeaderProps {
  onOpenMenu: () => void;
  isMenuOpen: boolean;
}

export function MobileHeader({ onOpenMenu, isMenuOpen }: MobileHeaderProps) {
  return (
    <header className="mob-hdr" aria-label="Mobile Navigation">
      <div className="mob-hdr__in">
        <Link href="/" className="mob-hdr__brand" aria-label="Iffah Sayed Home">
          <span className="mob-hdr__badge">
            <span className="mob-hdr__monogram">I</span>
            <span className="mob-hdr__dot">.</span>
          </span>
          <span className="mob-hdr__name">
            IFFAH<span className="mob-hdr__dot">.</span>
          </span>
        </Link>

        <div className="mob-hdr__actions">
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mob-hdr__btn"
            aria-label="Visit Iffah Sayed on LinkedIn"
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
          </a>

          <a
            href={SOCIAL_LINKS.email}
            className="mob-hdr__btn"
            aria-label="Email Iffah Sayed"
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
          </a>

          <Link
            href="/resume/"
            className="mob-hdr__btn"
            aria-label="View or download Iffah Sayed Resume"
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
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </Link>

          <button
            type="button"
            className="mob-hdr__btn mob-hdr__btn--menu"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="navm"
            aria-haspopup="dialog"
            onClick={onOpenMenu}
          >
            <svg
              aria-hidden="true"
              focusable="false"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

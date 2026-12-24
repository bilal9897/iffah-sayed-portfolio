'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brand } from './Brand';
import { HeroClock } from '@/components/hero/HeroClock';
import { useFocusTrap } from '@/lib/useFocusTrap';

export interface NavMobileProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Data Analytics', href: '/data-analytics/' },
  { label: 'Cybersecurity', href: '/cybersecurity/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Web Platforms', href: '/web-development/' },
  { label: 'Resume', href: '/resume/' },
];

export function NavMobile({ isOpen, onClose }: NavMobileProps) {
  const trapRef = useFocusTrap<HTMLDivElement>(isOpen, onClose);
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div
      ref={trapRef}
      className="navm open"
      id="navm"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      style={{ opacity: 1, pointerEvents: 'auto' }}
    >
      <div className="shell navm__top">
        <Brand />
        <button
          type="button"
          className="close-btn"
          id="navClose"
          onClick={onClose}
          aria-label="Close menu"
          style={{ minHeight: '44px', minWidth: '44px' }}
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 4l16 16M20 4 4 20" />
          </svg>
          Close
        </button>
      </div>

      <nav className="shell navm__nav" aria-label="Mobile Navigation Links">
        <ul id="navList">
          {NAV_ITEMS.map((item, i) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="navm__item"
                aria-current={pathname === item.href ? 'page' : undefined}
                style={{ '--d': `${i * 45 + 80}ms`, opacity: 1, transform: 'none' } as React.CSSProperties}
                onClick={onClose}
              >
                <small>{`0${i + 1}`}</small>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell navm__bot">
        <HeroClock />
        <a
          href="/Iffah_Sayed_Resume.pdf"
          download="Iffah_Sayed_Resume.pdf"
          id="navStart"
          style={{ minHeight: '44px' }}
          onClick={onClose}
        >
          Download Resume ↓
        </a>
      </div>
    </div>
  );
}

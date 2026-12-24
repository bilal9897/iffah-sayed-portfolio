'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HeroClock } from '@/components/hero/HeroClock';
import { PullCord } from '@/components/canvas/PullCord';
import { NavMobile } from './NavMobile';
import { MobileHeader } from './MobileHeader';
import { scrollToSection } from '@/lib/utils';

export interface NavbarProps {
  onOpenContact: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const [isStuck, setIsStuck] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const hdr = document.querySelector('.hdr');
    if (hdr) hdr.classList.remove('away');

    const mobHdr = document.querySelector('.mob-hdr');
    if (mobHdr) mobHdr.classList.remove('away');

    const cord = document.getElementById('cord');
    if (cord) cord.classList.remove('away');

    if (pathname && pathname !== '/') {
      document.body.classList.add('ready');
    }
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsStuck(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`hdr ${isHome ? 'rv' : ''} ${isStuck ? 'stuck' : ''}`}>
        <div className="shell hdr__in">
          <nav aria-label="Primary">
            <ul className="nav">
              <li>
                <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/data-analytics/"
                  aria-current={pathname?.startsWith('/data-analytics') ? 'page' : undefined}
                >
                  <span>Data Analytics</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/cybersecurity/"
                  aria-current={pathname?.startsWith('/cybersecurity') ? 'page' : undefined}
                >
                  <span>Cybersecurity</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/experience/"
                  aria-current={pathname?.startsWith('/experience') ? 'page' : undefined}
                >
                  <span>Experience</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/web-development/"
                  aria-current={pathname?.startsWith('/web-develop') ? 'page' : undefined}
                >
                  <span>Web Platforms</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/resume/"
                  aria-current={pathname?.startsWith('/resume') ? 'page' : undefined}
                >
                  <span>Resume</span>
                </Link>
              </li>
              <li>
                {isHome ? (
                  <button type="button" onClick={() => scrollToSection('about')}>
                    <span>Timeline</span>
                  </button>
                ) : (
                  <Link href="/#about">
                    <span>Timeline</span>
                  </Link>
                )}
              </li>
            </ul>
          </nav>

          <div className="hdr__right">
            <HeroClock />

            <button
              type="button"
              className="chip menu-btn"
              id="menuBtn"
              style={{ minHeight: '44px', minWidth: '44px' }}
              aria-haspopup="dialog"
              aria-controls="navm"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setIsMenuOpen(true)}
            >
              <span>
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M4 17h16" />
                </svg>
                <span className="word">Menu</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileHeader onOpenMenu={() => setIsMenuOpen(true)} isMenuOpen={isMenuOpen} />
      <PullCord />

      <NavMobile
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenContact={onOpenContact}
      />
    </>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { formatTime, formatDate, formatShortDate } from '@/lib/utils';

export function HeroClock({ className }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`chip clock ${className || ''}`} aria-label="United Arab Emirates local time">
      <div className="clock__desktop-view">
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ width: '13px', height: '13px', opacity: 0.75 }}
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span className="clock__lbl">UAE time</span>
        <span className="clock__time tnum">
          {now ? formatTime(now) : '12:00pm'}
        </span>
        <span className="clock__sep" aria-hidden="true" style={{ opacity: 0.4 }}>
          •
        </span>
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ width: '13px', height: '13px', opacity: 0.75 }}
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span className="clock__date">
          {now ? formatDate(now) : 'United Arab Emirates'}
        </span>
        <span className="clock__ds">
          {now ? formatShortDate(now) : 'UAE'}
        </span>
      </div>

      <div className="clock__mobile-status">
        <span className="status-sparkle" aria-hidden="true">◆</span>
        <span className="status-label">UAE · Analytics &amp; Coordination</span>
      </div>
    </div>
  );
}

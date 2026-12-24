'use client';

import React, { useRef } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'dark' | 'outline' | 'ghost' | 'pill';
  arrow?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export function Button({
  variant = 'dark',
  arrow = false,
  icon,
  children,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  return (
    <button
      ref={btnRef}
      type={type}
      className={cn(
        'pill',
        variant === 'dark' && 'pill--dark',
        variant === 'outline' && 'pill--outline',
        arrow && 'pill--arrow',
        className
      )}
      {...props}
    >
      <span className="pill__in">
        {children}
        {(arrow || icon) && (
          <span className="pill__badge">
            {icon ? (
              icon
            ) : (
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            )}
          </span>
        )}
      </span>
    </button>
  );
}

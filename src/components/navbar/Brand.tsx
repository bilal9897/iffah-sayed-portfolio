import React from 'react';
import Link from 'next/link';

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Iffah Sayed Home">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 48 48"
        fill="currentColor"
        width="24"
        height="24"
      >
        <path d="M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z" />
      </svg>
      <span>Iffah.</span>
    </Link>
  );
}

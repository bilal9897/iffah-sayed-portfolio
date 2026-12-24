'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export function DoorCursor() {
  const badgeRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Hide badge whenever route changes
  useEffect(() => {
    const badge = badgeRef.current;
    if (badge) badge.classList.remove('on');
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const badge = badgeRef.current;
    if (!badge) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    let over = false;

    const hide = () => {
      if (over || badge.classList.contains('on')) {
        over = false;
        badge.classList.remove('on');
      }
    };

    const place = (clientX: number, clientY: number) => {
      badge.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const isOverDoor = target ? !!target.closest('.unit .doorway') : false;

      if (!isOverDoor) {
        hide();
        return;
      }

      over = true;
      badge.classList.add('on');
      place(e.clientX, e.clientY);
    };

    // Immediately hide when clicking (e.g. clicking a door to open it)
    const handleClick = () => {
      hide();
    };

    // Immediately hide when scrolling away from doors
    const handleScroll = () => {
      hide();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handleClick, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handleClick);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="door-cursor" id="doorCursor" ref={badgeRef} aria-hidden="true">
      <span>Open door</span>
    </div>
  );
}

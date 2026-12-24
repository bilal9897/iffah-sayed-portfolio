'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DOORS } from '@/lib/constants';
import { createSpring, SpringController } from '@/lib/animation/springs';

export function DoorsSection() {
  const router = useRouter();
  const [activeDoor, setActiveDoor] = useState<number | null>(null);
  const [isReveal, setIsReveal] = useState(false);
  const [dinfoPos, setDinfoPos] = useState<{ left: number; top: number; width: number } | null>(null);

  const secRef = useRef<HTMLElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  const springsRef = useRef<Map<number, SpringController>>(new Map());
  const doorRefs = useRef<Map<number, HTMLSpanElement>>(new Map());
  const unitRefs = useRef<Map<number, HTMLLIElement>>(new Map());
  const isWalkingRef = useRef(false);
  const swipeStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    dx: number;
    dy: number;
    baseCur: number;
    step: number;
    pointerId: number | null;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    dx: 0,
    dy: 0,
    baseCur: 0,
    step: 0,
    pointerId: null,
  });
  const didSwipeRef = useRef(false);

  // Listen for hash (e.g. #photographer or #works)
  useEffect(() => {
    const checkHash = () => {
      if (typeof window !== 'undefined' && window.location.hash.includes('photo')) {
        setIsReveal(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => {
      window.removeEventListener('hashchange', checkHash);
      // Clean up header state when navigating away
      document.querySelector('.hdr')?.classList.remove('away');
      document.querySelector('.mob-hdr')?.classList.remove('away');
      document.getElementById('cord')?.classList.remove('away');
    };
  }, []);

  // Initialize door springs
  useEffect(() => {
    DOORS.forEach((door) => {
      const s = createSpring({ tension: 120, friction: 14 }, (o) => {
        const doorEl = doorRefs.current.get(door.id);
        const unitEl = unitRefs.current.get(door.id);
        const clamped = Math.max(0, o);
        if (doorEl) {
          doorEl.style.transform = `rotateY(${clamped * 72}deg)`;
        }
        if (unitEl) {
          unitEl.style.setProperty('--o', clamped.toFixed(4));
        }
      });
      springsRef.current.set(door.id, s);
    });

    return () => {
      springsRef.current.forEach((s) => s.stop());
    };
  }, []);

  // Mobile horizontal scroll translation: moves doors along the wall as user scrolls vertically
  const handleScroll = useCallback(() => {
    if (typeof window === 'undefined' || window.innerWidth >= 640 || isWalkingRef.current) return;
    const sec = secRef.current;
    const row = rowRef.current;
    if (!sec || !row) return;

    const rect = sec.getBoundingClientRect();
    const scrollable = sec.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
    const targetIdx = Math.min(DOORS.length - 1, Math.round(progress * 3));
    setActiveDoor(targetIdx);

    if (swipeStateRef.current.active && Math.abs(swipeStateRef.current.dx) > 10) return;

    const units = Array.from(row.children) as HTMLElement[];
    if (units.length > 1) {
      const step = units[1].offsetLeft - units[0].offsetLeft;
      const smoothCur = progress * 3;
      row.style.transform = `translate3d(${(-smoothCur * step).toFixed(2)}px, 0, 0)`;
    }
  }, []);

  const scrollToDoor = useCallback((idx: number) => {
    const sec = secRef.current;
    if (!sec || typeof window === 'undefined') return;
    const clamped = Math.max(0, Math.min(DOORS.length - 1, idx));
    const scrollable = sec.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const secTop = sec.getBoundingClientRect().top + window.scrollY;
    const targetY = secTop + (clamped / Math.max(1, DOORS.length - 1)) * scrollable;

    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const getDoorMetrics = () => {
    const sec = secRef.current;
    const row = rowRef.current;
    if (!sec || !row) return { baseCur: 0, step: 0 };
    const rect = sec.getBoundingClientRect();
    const scrollable = sec.offsetHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
    const units = Array.from(row.children) as HTMLElement[];
    const step = units.length > 1 ? units[1].offsetLeft - units[0].offsetLeft : 0;
    return { baseCur: progress * 3, step };
  };

  const beginSwipe = (clientX: number, clientY: number, pointerId: number | null = null) => {
    if (typeof window === 'undefined' || window.innerWidth >= 640 || isWalkingRef.current) return;
    const { baseCur, step } = getDoorMetrics();
    swipeStateRef.current = {
      active: true,
      startX: clientX,
      startY: clientY,
      dx: 0,
      dy: 0,
      baseCur,
      step,
      pointerId,
    };
    didSwipeRef.current = false;
  };

  const moveSwipe = (clientX: number, clientY: number) => {
    const st = swipeStateRef.current;
    if (!st.active || typeof window === 'undefined' || window.innerWidth >= 640) return;
    st.dx = clientX - st.startX;
    st.dy = clientY - st.startY;
    if (Math.abs(st.dx) > 12 && Math.abs(st.dx) > Math.abs(st.dy)) {
      didSwipeRef.current = true;
      const row = rowRef.current;
      if (row && st.step > 0) {
        row.style.transition = 'none';
        const offset = -st.baseCur * st.step + st.dx * 0.55;
        row.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      }
    }
  };

  const endSwipe = () => {
    const st = swipeStateRef.current;
    if (!st.active) return;
    const { dx, dy, baseCur } = st;
    st.active = false;
    st.pointerId = null;

    const row = rowRef.current;
    if (row) {
      row.style.transition = '';
    }

    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      const currentIdx = Math.round(baseCur);
      if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
        const nextIdx = dx < 0 ? currentIdx + 1 : currentIdx - 1;
        scrollToDoor(nextIdx);
      } else {
        handleScroll();
      }
    }

    if (didSwipeRef.current) {
      setTimeout(() => {
        didSwipeRef.current = false;
      }, 120);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [handleScroll]);

  const handleMouseEnter = (id: number) => {
    if (window.innerWidth < 640 || isWalkingRef.current) return;
    setActiveDoor(id);
    const s = springsRef.current.get(id);
    s?.set(0.14);

    const wall = wallRef.current;
    const unit = unitRefs.current.get(id);
    if (!wall || !unit) return;

    const wr = wall.getBoundingClientRect();
    const ur = unit.getBoundingClientRect();

    const toRight = id < 2;
    const leftPos = toRight
      ? ur.right - wr.left + 24
      : ur.left - wr.left - 320;

    const topPos = ur.top - wr.top + ur.height * 0.2;

    setDinfoPos({
      left: Math.max(16, leftPos),
      top: Math.max(10, topPos),
      width: Math.min(300, wr.width * 0.35),
    });
  };

  const handleMouseLeave = (id: number) => {
    if (window.innerWidth < 640 || isWalkingRef.current) return;
    setActiveDoor(null);
    const s = springsRef.current.get(id);
    s?.set(0);
    setDinfoPos(null);
  };

  // Cinematic Walk-Through Zoom Animation
  const handleDoorClick = (id: number, route: string) => {
    if (isWalkingRef.current) return;
    isWalkingRef.current = true;

    const sec = secRef.current;
    const unitEl = unitRefs.current.get(id);
    if (!sec || !unitEl) {
      router.push(route);
      return;
    }

    // 1. Remove custom cursor and slide header away
    const dc = document.getElementById('doorCursor');
    if (dc) dc.classList.remove('on');
    document.querySelector('.hdr')?.classList.add('away');
    document.querySelector('.mob-hdr')?.classList.add('away');
    document.getElementById('cord')?.classList.add('away');

    // 2. Swing the selected door wide open into the dark room
    unitEl.classList.add('press');
    setActiveDoor(id);

    DOORS.forEach((door) => {
      const s = springsRef.current.get(door.id);
      if (door.id === id) {
        s?.set(1.48); // Wide open ~106deg into room
      } else {
        s?.set(0);
      }
    });

    // 3. Calculate doorway center coordinates for zoom
    const openingEl = unitEl.querySelector('.opening') as HTMLElement;
    const doorEl = doorRefs.current.get(id);
    const r = openingEl ? openingEl.getBoundingClientRect() : unitEl.getBoundingClientRect();
    const dr = doorEl ? doorEl.getBoundingClientRect() : r;
    const gapL = Math.min(Math.max(dr.right, r.left), r.right - 6);
    const gw = Math.max(r.right - gapL, 12);
    const gh = r.height || 300;
    const cx = (gapL + r.right) / 2;
    const cy = r.top + gh * 0.5;

    const sr = sec.getBoundingClientRect();
    sec.style.transformOrigin = `${cx - sr.left}px ${cy - sr.top}px`;
    sec.classList.add('lift');
    sec.classList.add('through');

    const tx = window.innerWidth / 2 - cx;
    const ty = window.innerHeight / 2 - cy;
    const sEnd = Math.max(window.innerWidth / gw, window.innerHeight / gh) * 1.35;
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const zoomOf = (e: number) => Math.exp(Math.log(sEnd) * e);

    const duration = 1200; // ms
    let handed = false;

    // Small delay to let the door swing begin, then camera rushes through
    setTimeout(() => {
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const e = ease(p);
        const sc = zoomOf(e);
        const f = Math.min(1, e * 1.6);

        sec.style.transform = `translate(${tx * f}px, ${ty * f}px) scale(${sc})`;

        // As darkness engulfs the screen, navigate seamlessly
        if (!handed && (sc >= sEnd / 1.18 || p >= 0.86)) {
          handed = true;
          router.push(route);
        }

        if (p < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    }, 200);
  };

  const currentDisplayDoor = activeDoor !== null ? activeDoor : 0;

  return (
    <section
      id="works"
      ref={secRef}
      className={`doors in ${activeDoor !== null ? 'focus' : ''} ${isReveal ? 'reveal' : ''}`}
      aria-labelledby="doorsTitle"
    >
      <span id="doors" aria-hidden="true" style={{ position: 'absolute', top: 0, pointerEvents: 'none' }} />
      <div className="doors__tex" aria-hidden="true" />

      <div className="doors__pin">
        <div className="shell doors__wall" ref={wallRef}>
          <h2 className="sr-only" id="doorsTitle">
            Explore by domain
          </h2>

          <p className="paint" aria-hidden="true">
            Explore work <br className="mbr" />across disciplines
          </p>

          <p className="doors__hint" aria-hidden="true">
            Swipe to explore domains
          </p>

          {/* Door details badge */}
          <div
            className={`dinfo ${activeDoor !== null ? 'on' : ''}`}
            id="dinfo"
            aria-live="polite"
            style={
              dinfoPos
                ? {
                    left: `${dinfoPos.left}px`,
                    top: `${dinfoPos.top}px`,
                    width: `${dinfoPos.width}px`,
                  }
                : undefined
            }
          >
            <h3 className="dinfo__h">{DOORS[currentDisplayDoor].title}</h3>
            <p className="dinfo__t">{DOORS[currentDisplayDoor].subtitle}</p>
            <ul className="dinfo__p">
              {DOORS[currentDisplayDoor].details.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="doors__dots" aria-label="Select discipline door">
            {DOORS.slice(0, 4).map((door) => (
              <button
                key={door.id}
                type="button"
                className={currentDisplayDoor === door.id ? 'on' : ''}
                aria-label={`View ${door.title}`}
                onClick={() => scrollToDoor(door.id)}
              />
            ))}
          </div>

          <ul
            className="doors__row"
            ref={rowRef}
            onTouchStart={(e) => {
              if (e.touches.length === 1) {
                beginSwipe(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            onTouchMove={(e) => {
              if (e.touches.length === 1) {
                moveSwipe(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            onTouchEnd={() => endSwipe()}
            onTouchCancel={() => endSwipe()}
            onPointerDown={(e) => {
              if (e.pointerType !== 'touch') {
                beginSwipe(e.clientX, e.clientY, e.pointerId);
              }
            }}
            onPointerMove={(e) => {
              if (e.pointerType !== 'touch' && swipeStateRef.current.pointerId === e.pointerId) {
                moveSwipe(e.clientX, e.clientY);
              }
            }}
            onPointerUp={(e) => {
              if (e.pointerType !== 'touch') endSwipe();
            }}
          >
            {DOORS.map((door) => (
              <li
                key={door.id}
                ref={(el) => {
                  if (el) unitRefs.current.set(door.id, el);
                }}
                className={`unit ${door.isSecret ? 'unit--secret' : ''} ${activeDoor === door.id ? 'on' : ''}`}
                style={
                  {
                    '--i': door.id,
                    '--door': door.color,
                    '--door-dk': door.colorDark,
                  } as React.CSSProperties
                }
              >
                <Link
                  href={door.route}
                  className="doorway"
                  aria-label={`Open ${door.title} — ${door.subtitle}`}
                  onClick={(e) => {
                    if (didSwipeRef.current) {
                      e.preventDefault();
                      return;
                    }
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                      return;
                    }
                    e.preventDefault();
                    handleDoorClick(door.id, door.route);
                  }}
                  onMouseEnter={() => handleMouseEnter(door.id)}
                  onMouseLeave={() => handleMouseLeave(door.id)}
                  onFocus={() => handleMouseEnter(door.id)}
                  onBlur={() => handleMouseLeave(door.id)}
                >
                  <span className="casing" />
                  <span className="opening">
                    <span className="room" />
                    <span className="spill" />
                    <span
                      className="door"
                      ref={(el) => {
                        if (el) doorRefs.current.set(door.id, el);
                      }}
                    >
                      <span className="door__flute" />
                      <span className="plate">{door.title}</span>
                      <span className="handle">
                        <span className="handle__lever" />
                        <span className="handle__lock" />
                      </span>
                      <span className="door__shade" />
                      <span className="leak" />
                    </span>
                    <span className="sill" />
                  </span>
                  <span className="pool" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="doors__floor" aria-hidden="true" />
      </div>
    </section>
  );
}

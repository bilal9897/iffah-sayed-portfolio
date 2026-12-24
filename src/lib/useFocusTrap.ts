import { useEffect, useRef } from 'react';

/**
 * WCAG 2.2 AA compliant focus trap hook.
 * Traps Tab/Shift+Tab navigation inside open dialogs,
 * restores focus to the triggering element on close,
 * closes with Escape, and locks body scrolling.
 */
export function useFocusTrap<T extends HTMLElement = HTMLDivElement>(
  isOpen: boolean,
  onClose?: () => void
) {
  const containerRef = useRef<T>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // 1. Save previously active element to restore focus on close
    triggerRef.current = document.activeElement as HTMLElement | null;

    // 2. Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const container = containerRef.current;
    if (container) {
      const getFocusable = () =>
        Array.from(
          container.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null || el.offsetWidth > 0 || el.offsetHeight > 0);

      const focusable = getFocusable();
      if (focusable.length > 0) {
        setTimeout(() => {
          focusable[0]?.focus();
        }, 50);
      }

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && onClose) {
          e.preventDefault();
          onClose();
          return;
        }

        if (e.key === 'Tab') {
          const elements = getFocusable();
          if (elements.length === 0) {
            e.preventDefault();
            return;
          }
          const first = elements[0];
          const last = elements[elements.length - 1];

          if (e.shiftKey) {
            if (document.activeElement === first) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      };

      window.addEventListener('keydown', onKeyDown);

      return () => {
        window.removeEventListener('keydown', onKeyDown);
        document.body.style.overflow = originalOverflow;
        if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
          triggerRef.current.focus();
        }
      };
    }

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  return containerRef;
}


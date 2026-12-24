'use client';

import React, { useEffect, useState } from 'react';

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
}

export function ContentProtection() {
  const [isShieldActive, setIsShieldActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return;

    const isBot =
      navigator.webdriver ||
      /bot|crawl|spider|slurp|googlebot|bingbot|oai-searchbot|chatgpt|claude|perplexity|lighthouse/i.test(
        navigator.userAgent
      );
    if (isBot) return;

    let shieldTimer: ReturnType<typeof setTimeout> | null = null;
    const triggerShield = () => {
      setIsShieldActive(true);
      if (shieldTimer) clearTimeout(shieldTimer);
      shieldTimer = setTimeout(() => {
        setIsShieldActive(false);
      }, 1400);
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const handleSelectOrDrag = (e: Event) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key?.toLowerCase() || '';
      const mod = e.ctrlKey || e.metaKey;

      // PrintScreen key
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        e.preventDefault();
        triggerShield();
        try {
          if (navigator.clipboard?.writeText) {
            void navigator.clipboard.writeText('');
          }
        } catch {
          // Clipboard permission may be denied without user gesture
        }
        return;
      }

      // macOS / Windows browser capture shortcuts (best-effort)
      if ((e.metaKey && e.shiftKey && ['3', '4', '5'].includes(key)) || (mod && e.shiftKey && key === 's')) {
        e.preventDefault();
        triggerShield();
        return;
      }

      // Block Print, Save Page, View Source everywhere
      if (mod && ['p', 's', 'u'].includes(key)) {
        e.preventDefault();
        if (key === 'p') triggerShield();
        return;
      }

      // Block Copy / Cut / Select-All outside editable inputs
      if (mod && ['c', 'x', 'a'].includes(key) && !isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        triggerShield();
        try {
          if (navigator.clipboard?.writeText) {
            void navigator.clipboard.writeText('');
          }
        } catch {
          // Ignore clipboard rejection
        }
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopyOrCut);
    document.addEventListener('cut', handleCopyOrCut);
    document.addEventListener('selectstart', handleSelectOrDrag);
    document.addEventListener('dragstart', handleSelectOrDrag);
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    window.addEventListener('keyup', handleKeyUp, { capture: true });

    return () => {
      if (shieldTimer) clearTimeout(shieldTimer);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopyOrCut);
      document.removeEventListener('cut', handleCopyOrCut);
      document.removeEventListener('selectstart', handleSelectOrDrag);
      document.removeEventListener('dragstart', handleSelectOrDrag);
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
      window.removeEventListener('keyup', handleKeyUp, { capture: true });
    };
  }, []);

  if (!isShieldActive) return null;

  return (
    <div className="capture-shield" role="status" aria-live="assertive">
      <div className="capture-shield__card">
        <span>Screen Capture &amp; Copying Restricted</span>
      </div>
    </div>
  );
}

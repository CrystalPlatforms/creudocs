// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

/* Internal utilities for the layer components (Dialog, Alert Dialog, Drawer, Sheet, Backdrop).
   Not part of the library's public API. */

import { useEffect, useState } from 'react';

let lockCount = 0;
let previousOverflow: string | null = null;

/** Locks page scrolling while a layer is open; safe with nested layers. */
export function lockScroll(): void {
  if (lockCount === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  lockCount += 1;
}

/** Releases the lock taken by lockScroll. */
export function unlockScroll(): void {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0 && previousOverflow !== null) {
    document.body.style.overflow = previousOverflow;
    previousOverflow = null;
  }
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not(:disabled)',
  'input:not(:disabled)',
  'select:not(:disabled)',
  'textarea:not(:disabled)',
  '[tabindex]:not([tabindex="-1"])',
].join(',');
/** Loops the Tab key inside the container — focus trap for modal dialogs. */
export function trapTabKey(
  container: HTMLElement | null,
  event: { key: string; shiftKey: boolean; preventDefault(): void },
): void {
  if (!container || event.key !== 'Tab') return;
  const items = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  if (items.length === 0) {
    event.preventDefault();
    container.focus();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  if (event.shiftKey && (active === first || active === container)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

/** Keeps a layer in the DOM for `delay` ms after open is set to false,
    so the exit animation gets to play. Returns "whether to keep rendering". */
export function useDelayedUnmount(open: boolean, delay = 180): boolean {
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setMounted(false), delay);
    return () => window.clearTimeout(timer);
  }, [open, delay]);

  return mounted;
}

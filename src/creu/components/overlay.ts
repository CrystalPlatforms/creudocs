/* Wewnętrzne narzędzia dla komponentów warstw (Dialog, Alert Dialog, Drawer, Sheet, Backdrop).
   Nie są częścią publicznego API biblioteki. */

import { useEffect, useState } from 'react';

let lockCount = 0;
let previousOverflow: string | null = null;

/** Blokuje przewijanie strony na czas otwarcia warstwy; bezpieczna przy zagnieżdżonych warstwach. */
export function lockScroll(): void {
  if (lockCount === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  lockCount += 1;
}

/** Zdejmuje blokadę z lockScroll. */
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
/** Zapętla klawisz Tab wewnątrz kontenera — pułapka focusu dla okien modalnych. */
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

/** Trzyma warstwę w DOM przez `delay` ms po ustawieniu open=false,
    żeby zdążyła zagrać animacja wyjścia. Zwraca "czy jeszcze renderować". */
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

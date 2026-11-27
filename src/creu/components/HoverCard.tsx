import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { FocusEvent, HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import './HoverCard.css';

/** Położenie karty względem wyzwalacza. */
export type HoverCardPlacement =
  | 'bottom-start'
  | 'bottom-end'
  | 'top-start'
  | 'top-end';

export interface HoverCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onOpenChange' | 'content'> {
  /** Treść karty. */
  content: ReactNode;
  /** Wyzwalacz — element opisywany przez kartę. */
  children?: ReactNode;
  /** Położenie karty. Domyślnie "bottom-start". */
  placement?: HoverCardPlacement;
  /** Szerokość karty w px. Domyślnie 300. */
  width?: number;
  /** Opóźnienie otwarcia po najechaniu, w ms. Domyślnie 200. */
  openDelay?: number;
  /** Grace time na przejście z wyzwalacza do karty, w ms. Domyślnie 150. */
  closeDelay?: number;
  /** Wywoływane przy każdej zmianie stanu otwarcia. */
  onOpenChange?: (open: boolean) => void;
  /** Etykieta karty dla czytników ekranu. */
  'aria-label'?: string;
}

/** Hover Card — rozbudowana karta podpowiedzi otwierana najechaniem lub focusem. */
export const HoverCard = function HoverCard({
  content,
  children,
  placement = 'bottom-start',
  width = 300,
  openDelay = 200,
  closeDelay = 150,
  onOpenChange,
  'aria-label': ariaLabel,
  className,
  ...rest
}: HoverCardProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [flipUp, setFlipUp] = useState(false);
  const panelId = useId();

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => clearTimer, []);

  const setOpenState = useCallback((next: boolean) => {
    clearTimer();
    setOpen(next);
    onOpenChange?.(next);
  }, [onOpenChange]);

  const schedule = (next: boolean, timeout: number) => {
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      setOpen(next);
      onOpenChange?.(next);
    }, timeout);
  };

  // Klik poza komponentem zamyka kartę.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpenState(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, setOpenState]);

  // Karta otwiera się w dole; gdy brakuje miejsca, a jest nad — w górę.
  useLayoutEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const root = rootRef.current;
    if (!panel || !root) return;
    const rootRect = root.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rootRect.bottom;
    const spaceAbove = rootRect.top;
    setFlipUp(spaceBelow < panel.offsetHeight + 8 && spaceAbove > spaceBelow);
  }, [open]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpenState(false);
    }
  };

  // Blur przechodzący w głąb karty (np. do linku) nie zamyka.
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (rootRef.current?.contains(event.relatedTarget as Node)) return;
    setOpenState(false);
  };

  const vertical = flipUp ? 'top' : 'bottom';
  const horizontal = placement.endsWith('end') ? 'end' : 'start';

  const classes = ['creu-hovercard'];
  if (open) classes.push('creu-hovercard--open');
  if (className) classes.push(className);

  return (
    <div
      ref={rootRef}
      className={classes.join(' ')}
      onMouseEnter={() => schedule(true, openDelay)}
      onMouseLeave={() => schedule(false, closeDelay)}
      onFocus={(event) => {
        if (rootRef.current?.contains(event.target as Node)) setOpenState(true);
      }}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      {...rest}
    >
      <button
        type="button"
        className="creu-hovercard__trigger"
        aria-describedby={open ? panelId : undefined}
        aria-label={children == null || children === false ? ariaLabel : undefined}
      >
        <span className="creu-hovercard__label">{children}</span>
      </button>
      {open ? (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label={ariaLabel}
          className={`creu-hovercard__panel creu-hovercard__panel--${vertical}-${horizontal}`}
          style={{ width }}
        >
          {content}
        </div>
      ) : null}
    </div>
  );
};

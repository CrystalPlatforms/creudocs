import { useEffect, useId, useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './IconButton';
import { IconX } from './icons';
import { lockScroll, unlockScroll, trapTabKey, useDelayedUnmount } from './overlay';
import './Drawer.css';

/** Strona, z której wysuwa się panel. */
export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

export interface DrawerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose' | 'title'> {
  /** Czy panel jest otwarty — tryb w pełni kontrolowany. */
  open: boolean;
  /** Wywoływane przy żądaniu zamknięcia (Escape, klik w tło, przycisk zamknięcia). */
  onClose: () => void;
  /** Strona wysuwania. Domyślnie "right". */
  side?: DrawerSide;
  /** Rozmiar panelu. Domyślnie "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Tytuł w nagłówku panelu. */
  title?: ReactNode;
  /** Treść panelu. */
  children?: ReactNode;
  /** Stopka z akcjami, zwykle przyciski. */
  footer?: ReactNode;
  /** Pokazuje przycisk zamknięcia. Domyślnie true. */
  showClose?: boolean;
  /** Etykieta panelu dla czytników ekranu, gdy brak tytułu. Domyślnie "Drawer". */
  'aria-label'?: string;
}

/** Drawer — panel wysuwany z krawędzi ekranu nad zaciemnionym tłem. */
export const Drawer = function Drawer({
  open,
  onClose,
  side = 'right',
  size = 'md',
  title,
  children,
  footer,
  showClose = true,
  'aria-label': ariaLabel = 'Drawer',
  className,
  ...rest
}: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    lockScroll();
    return () => {
      unlockScroll();
      restoreFocusRef.current?.focus();
    };
  }, [open]);

  const mounted = useDelayedUnmount(open);
  const closing = mounted && !open;

  // Panel pojawia się w DOM dopiero w kolejnym renderze (useDelayedUnmount), więc fokus
  // idzie stąd, a nie z efektu [open] — tam rAF trafiał jeszcze na pusty ref.
  useEffect(() => {
    if (!open || !mounted) return;
    panelRef.current?.focus();
  }, [open, mounted]);

  if (!mounted) return null;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else {
      trapTabKey(panelRef.current, event);
    }
  };

  const classes = [
    'creu-drawer__panel',
    `creu-drawer__panel--${side}`,
    `creu-drawer__panel--${size}`,
  ];
  if (className) classes.push(className);

  return createPortal(
    <div
      className={[
        'creu-drawer',
        `creu-drawer--${side}`,
        closing ? 'creu-drawer--closing' : '',
      ].filter(Boolean).join(' ')}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      {...rest}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title != null ? titleId : undefined}
        aria-label={title == null ? ariaLabel : undefined}
        tabIndex={-1}
        className={classes.join(' ')}
        onKeyDown={onKeyDown}
      >
        <header className="creu-drawer__header">
          <h2 id={titleId} className="creu-drawer__title">{title}</h2>
          {showClose ? (
            <IconButton label="Close" onClick={onClose}>
              <IconX size={18} />
            </IconButton>
          ) : null}
        </header>
        <div className="creu-drawer__body">{children}</div>
        {footer != null ? <footer className="creu-drawer__footer">{footer}</footer> : null}
      </div>
    </div>,
    document.body,
  );
};

import { useEffect, useId, useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './IconButton';
import { IconX } from './icons';
import { lockScroll, unlockScroll, trapTabKey, useDelayedUnmount } from './overlay';
import './Dialog.css';

/** Rozmiar okna dialogowego. */
export type DialogSize = 'sm' | 'md' | 'lg';

export interface DialogProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose' | 'title'> {
  /** Czy okno jest otwarte — tryb w pełni kontrolowany. */
  open: boolean;
  /** Wywoływane przy żądaniu zamknięcia (Escape, klik w tło, przycisk zamknięcia). */
  onClose: () => void;
  /** Tytuł okna. */
  title?: ReactNode;
  /** Tekst pomocniczy pod tytułem. */
  description?: ReactNode;
  /** Treść okna. */
  children?: ReactNode;
  /** Stopka z akcjami, zwykle przyciski. */
  footer?: ReactNode;
  /** Rozmiar okna. Domyślnie "md". */
  size?: DialogSize;
  /** Czy Escape i klik w tło zamykają okno. Domyślnie true. */
  dismissible?: boolean;
  /** Pokazuje przycisk zamknięcia w nagłówku. Domyślnie true. */
  showClose?: boolean;
  /** Etykieta okna dla czytników ekranu, gdy brak tytułu. Domyślnie "Dialog". */
  'aria-label'?: string;
}

/** Okno modalne (Dialog / Modal) — panel nad zaciemnionym tłem strony. */
export const Dialog = function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  dismissible = true,
  showClose = true,
  'aria-label': ariaLabel = 'Dialog',
  className,
  ...rest
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  // Fokus wchodzi do panelu, strona nie scrolluje; po zamknięciu fokus wraca na wyzwalacz.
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
    if (event.key === 'Escape' && dismissible) {
      event.preventDefault();
      onClose();
    } else {
      trapTabKey(panelRef.current, event);
    }
  };

  const classes = ['creu-dialog__panel', `creu-dialog__panel--${size}`];
  if (className) classes.push(className);

  return createPortal(
    <div
      className={closing ? 'creu-dialog creu-dialog--closing' : 'creu-dialog'}
      onClick={dismissible ? (event) => { if (event.target === event.currentTarget) onClose(); } : undefined}
      {...rest}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title != null ? titleId : undefined}
        aria-describedby={description != null ? descriptionId : undefined}
        aria-label={title == null ? ariaLabel : undefined}
        tabIndex={-1}
        className={classes.join(' ')}
        onKeyDown={onKeyDown}
      >
        {showClose && title == null ? (
          <IconButton
            label="Close"
            className="creu-dialog__close--floating"
            onClick={onClose}
          >
            <IconX size={18} />
          </IconButton>
        ) : null}
        {title != null ? (
          <header className="creu-dialog__header">
            <h2 id={titleId} className="creu-dialog__title">{title}</h2>
            {showClose ? (
              <IconButton label="Close" onClick={onClose}>
                <IconX size={18} />
              </IconButton>
            ) : null}
          </header>
        ) : null}
        {description != null ? (
          <p id={descriptionId} className="creu-dialog__description">{description}</p>
        ) : null}
        {children != null ? <div className="creu-dialog__body">{children}</div> : null}
        {footer != null ? <footer className="creu-dialog__footer">{footer}</footer> : null}
      </div>
    </div>,
    document.body,
  );
};

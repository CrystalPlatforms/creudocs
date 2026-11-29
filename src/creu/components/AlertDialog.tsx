import { useEffect, useId, useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './Button';
import { lockScroll, unlockScroll, trapTabKey, useDelayedUnmount } from './overlay';
import type { DialogSize } from './Dialog';
import './AlertDialog.css';

export interface AlertDialogProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose' | 'title'> {
  /** Czy okno jest otwarte — tryb w pełni kontrolowany. */
  open: boolean;
  /** Wywoływane przy żądaniu zamknięcia (Escape, Anuluj, potwierdzenie). */
  onClose: () => void;
  /** Tytuł okna. */
  title: ReactNode;
  /** Treść pytania — opis konsekwencji. */
  children?: ReactNode;
  /** Etykieta przycisku potwierdzenia. Domyślnie "Confirm". */
  confirmLabel?: string;
  /** Etykieta przycisku anulowania. Domyślnie "Cancel". */
  cancelLabel?: string;
  /** Wywoływane po potwierdzeniu; potem okno się zamyka. */
  onConfirm?: () => void;
  /** Akcja krytyczna — czerwony przycisk potwierdzenia. Domyślnie true. */
  destructive?: boolean;
  /** Blokuje przycisk potwierdzenia, np. do czasu wpisania frazy. */
  confirmDisabled?: boolean;
  /** Rozmiar okna. Domyślnie "sm". */
  size?: DialogSize;
  /** Etykieta okna dla czytników ekranu. Domyślnie "Alert". */
  'aria-label'?: string;
}

/** Alert Dialog — wymagające okno potwierdzenia; nie zamyka się klikiem w tło. */
export const AlertDialog = function AlertDialog({
  open,
  onClose,
  title,
  children,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  destructive = true,
  confirmDisabled = false,
  size = 'sm',
  'aria-label': ariaLabel = 'Alert',
  className,
  ...rest
}: AlertDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  // Fokus startuje na przycisku anulowania — najbezpieczniejszej akcji.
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
  // na Anuluj idzie stąd, a nie z efektu [open] — tam rAF trafiał jeszcze na pusty ref.
  useEffect(() => {
    if (!open || !mounted) return;
    cancelRef.current?.focus();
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

  const confirm = () => {
    onConfirm?.();
    onClose();
  };

  const classes = ['creu-alertdialog__panel', `creu-alertdialog__panel--${size}`];
  if (className) classes.push(className);

  return createPortal(
    <div
      className={closing ? 'creu-alertdialog creu-alertdialog--closing' : 'creu-alertdialog'}
      {...rest}
    >
      <div
        ref={panelRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={children != null ? descriptionId : undefined}
        aria-label={ariaLabel}
        tabIndex={-1}
        className={classes.join(' ')}
        onKeyDown={onKeyDown}
      >
        <h2 id={titleId} className="creu-alertdialog__title">{title}</h2>
        {children != null ? (
          <p id={descriptionId} className="creu-alertdialog__description">{children}</p>
        ) : null}
        <footer className="creu-alertdialog__footer">
          <Button ref={cancelRef} variant="bordered" size="sm" onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? 'destructive' : 'accent'}
            size="sm"
            onClick={confirm}
            disabled={confirmDisabled}
          >
            {confirmLabel}
          </Button>
        </footer>
      </div>
    </div>,
    document.body,
  );
};

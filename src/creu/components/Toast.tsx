import { useEffect, useId, useRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './IconButton';
import { IconAlertTriangle, IconCircleCheck, IconCircleX, IconInfoCircle, IconX } from './icons';
import { useDelayedUnmount } from './overlay';
import './Toast.css';

/** Rodzaj powiadomienia — dobiera kolor i ikonę domyślną. */
export type ToastVariant = 'info' | 'success' | 'warning' | 'destructive';

const defaultIcons: Record<ToastVariant, ReactNode> = {
  info: <IconInfoCircle size={18} />,
  success: <IconCircleCheck size={18} />,
  warning: <IconAlertTriangle size={18} />,
  destructive: <IconCircleX size={18} />,
};

/* Współdzielony kontener sterty — wszystkie toasty lądują w prawym dolnym rogu.
   Kontener wyszukujemy w DOM, nie w zmiennej modułu — wtedy przetrwa HMR
   i nie powstaną zjawiskowe duplikaty przy przeładowaniu modułu. */
function getStackContainer(): HTMLElement {
  const existing = document.querySelector<HTMLElement>('.creu-toast-stack');
  if (existing) return existing;
  const container = document.createElement('div');
  container.className = 'creu-toast-stack';
  document.body.appendChild(container);
  return container;
}

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Czy powiadomienie jest widoczne — tryb w pełni kontrolowany. */
  open: boolean;
  /** Wywoływane przy żądaniu zamknięcia (autoczas, przycisk, akcja). */
  onClose: () => void;
  /** Rodzaj powiadomienia. Domyślnie "info". */
  variant?: ToastVariant;
  /** Nagłówek powiadomienia. */
  title?: ReactNode;
  /** Treść powiadomienia. */
  children?: ReactNode;
  /** Slot na akcję, np. przycisk "Undo". */
  action?: ReactNode;
  /** Czas do automatycznego zamknięcia, w ms; 0 wyłącza auttozamykanie. Domyślnie 4000. */
  duration?: number;
}

/** Toast / Snackbar — ulotne powiadomienie; nowe dochodzą w stacku w prawym dolnym rogu. */
export const Toast = function Toast({
  open,
  onClose,
  variant = 'info',
  title,
  children,
  action,
  duration = 4000,
  className,
  ...rest
}: ToastProps) {
  const titleId = useId();
  const bodyId = useId();
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // Auttozamykanie — timer tyka dopiero gdy powiadomienie jest otwarte.
  useEffect(() => {
    clearTimer();
    if (!open || duration <= 0) return undefined;
    timerRef.current = window.setTimeout(onClose, duration);
    return clearTimer;
    // onClose bywa nową funkcją przy każdym renderze — celowo nie w zależnościach.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, duration]);

  useEffect(() => clearTimer, []);

  const mounted = useDelayedUnmount(open);
  const closing = mounted && !open;

  if (!mounted) return null;

  // Krytyczne komunikaty czytniki ekranu zgłaszają od razu; reszta uprzejmie.
  const role = variant === 'destructive' ? 'alert' : 'status';

  const classes = ['creu-toast', `creu-toast--${variant}`, closing ? 'creu-toast--closing' : ''];
  if (className) classes.push(className);

  return createPortal(
    <div
      role={role}
      aria-labelledby={title != null ? titleId : undefined}
      aria-describedby={children != null ? bodyId : undefined}
      className={classes.join(' ')}
      {...rest}
    >
      <span className="creu-toast__icon" aria-hidden>{defaultIcons[variant]}</span>
      <div className="creu-toast__content">
        {title != null ? (
          <span id={titleId} className="creu-toast__title">{title}</span>
        ) : null}
        {children != null ? (
          <div id={bodyId} className="creu-toast__body">{children}</div>
        ) : null}
      </div>
      {action != null ? <div className="creu-toast__action">{action}</div> : null}
      <IconButton size="sm" label="Dismiss" className="creu-toast__close" onClick={onClose}>
        <IconX size={16} />
      </IconButton>
    </div>,
    getStackContainer(),
  );
};

import { useEffect, useId, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { lockScroll, unlockScroll, trapTabKey, useDelayedUnmount } from './overlay';
import './Sheet.css';

export interface SheetProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose' | 'title'> {
  /** Czy arkusz jest otwarty — tryb w pełni kontrolowany. */
  open: boolean;
  /** Wywoływane przy żądaniu zamknięcia (Escape, klik w tło). */
  onClose: () => void;
  /** Tytuł arkusza. */
  title?: ReactNode;
  /** Tekst pomocniczy pod tytułem. */
  description?: ReactNode;
  /** Treść arkusza. */
  children?: ReactNode;
  /** Stopka z akcjami, zwykle przyciski. */
  footer?: ReactNode;
  /** Maksymalna wysokość treści. Domyślnie "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Pokazuje uchwyt u góry arkusza. Domyślnie true. */
  showHandle?: boolean;
  /** Etykieta arkusza dla czytników ekranu, gdy brak tytułu. Domyślnie "Sheet". */
  'aria-label'?: string;
}

/** Sheet — arkusz wysuwany od dołu ekranu w stylu mobilnym, z uchwytem i zaokrąglonym górnym brzegiem. */
export const Sheet = function Sheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  showHandle = true,
  'aria-label': ariaLabel = 'Sheet',
  className,
  ...rest
}: SheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  // Przeciąganie uchwytu w dół — zwijanie arkusza.
  const dragStartRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [dragDy, setDragDy] = useState(0);

  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    setDragDy(0);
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

  const onHandlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    dragStartRef.current = event.clientY;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onHandlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (dragStartRef.current == null) return;
    setDragDy(Math.max(0, event.clientY - dragStartRef.current));
  };

  const onHandlePointerUp = () => {
    const dy = dragDy;
    dragStartRef.current = null;
    setDragging(false);
    suppressClickRef.current = true;
    if (dy > 80) {
      // Zostawiamy dragDy — animacja wyjścia rusza z aktualnego położenia.
      onClose();
      return;
    }
    if (dy < 8) {
      setDragDy(0);
      onClose();
      return;
    }
    setDragDy(0); // nie doszarpnięty — wraca na miejsce
  };

  const onHandleClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    onClose();
  };

  const classes = ['creu-sheet__panel', `creu-sheet__panel--${size}`];
  if (className) classes.push(className);

  const panelStyle = dragDy > 0
    ? {
        transform: `translateY(${dragDy}px)`,
        transition: dragging ? 'none' : undefined,
      }
    : undefined;

  return createPortal(
    <div
      className={closing ? 'creu-sheet creu-sheet--closing' : 'creu-sheet'}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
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
        style={panelStyle}
        onKeyDown={onKeyDown}
      >
        {showHandle ? (
          <button
            type="button"
            className="creu-sheet__handle"
            aria-label="Close sheet"
            onPointerDown={onHandlePointerDown}
            onPointerMove={onHandlePointerMove}
            onPointerUp={onHandlePointerUp}
            onClick={onHandleClick}
          />
        ) : null}
        {title != null || description != null ? (
          <header className="creu-sheet__header">
            {title != null ? (
              <h2 id={titleId} className="creu-sheet__title">{title}</h2>
            ) : null}
            {description != null ? (
              <p id={descriptionId} className="creu-sheet__description">{description}</p>
            ) : null}
          </header>
        ) : null}
        <div className="creu-sheet__body">{children}</div>
        {footer != null ? <footer className="creu-sheet__footer">{footer}</footer> : null}
      </div>
    </div>,
    document.body,
  );
};

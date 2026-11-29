import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import type {
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './IconButton';
import { IconAlertTriangle, IconCircleCheck, IconCircleX, IconInfoCircle, IconX } from './icons';
import { Loader } from './Loader';
import { useDelayedUnmount } from './overlay';
import { TOAST_DEFAULT_LIMIT, toastStack } from './toastStack';
import './Toast.css';

/** Rodzaj powiadomienia — dobiera kolor i ikonę domyślną. */
export type ToastVariant = 'info' | 'success' | 'warning' | 'destructive';
/** Wariant z stanem ładowania: "loading" pokazuje spinner i nie uruchamia licznika. */
export type ToastVariantOrLoading = ToastVariant | 'loading';

/** Minimalny ruch, który uznajemy za przeciąganie, a nie klik. */
const DRAG_THRESHOLD_PX = 8;
/** Przesunięcie w stronę krawędzi ekranu, po którym puszczenie zamyka toast. */
const SWIPE_COMMIT_PX = 40;
/** Przesunięcie w stronę środka ekranu jest tłumione — toast wraca jak na gumce. */
const DAMPING = 0.3;
/** Czas animacji wyjścia — musi się zgadzać z --creu-toast-duration w Toast.css. */
const EXIT_MS = 360;

const INTERACTIVE_SELECTOR = 'button, a, input, textarea, select, [role="button"]';

const defaultIcons: Record<ToastVariant, ReactNode> = {
  info: <IconInfoCircle size={18} />,
  success: <IconCircleCheck size={18} />,
  warning: <IconAlertTriangle size={18} />,
  destructive: <IconCircleX size={18} />,
};

/** setPointerCapture rzuca, gdy wskaźnik już nie jest aktywny — wtedy przeciąganie po prostu bez przechwycenia. */
const capturePointer = (element: HTMLElement, pointerId: number) => {
  try {
    element.setPointerCapture(pointerId);
  } catch {
    // Wskaźnik zniknął między zdarzeniami — nie jest to błąd stanu.
  }
};

const clearTimer = (timerRef: { current: number | null }) => {
  if (timerRef.current !== null) {
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
  }
};

/** Klik tuż po geście nie może trafić w to, co leży pod toastem — zamknięty toast jest już
    pointer-events: none, więc click idzie w element pod spodem. Połykamy go na dokumencie;
    nasłuch znika po pierwszym kliku, następnym naciśnięciu albo po 400 ms. */
function swallowNextClick(): void {
  const swallow = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  const cleanup = () => {
    document.removeEventListener('click', onDocumentClick, true);
    document.removeEventListener('pointerdown', cleanup, true);
  };
  const onDocumentClick = (event: Event) => {
    swallow(event);
    cleanup();
  };
  document.addEventListener('click', onDocumentClick, true);
  document.addEventListener('pointerdown', cleanup, true);
  window.setTimeout(cleanup, 400);
}

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onClose'> {
  /** Czy powiadomienie jest widoczne — tryb w pełni kontrolowany. */
  open: boolean;
  /** Wywoływane przy żądaniu zamknięcia (licznik, przycisk, akcja, Escape, gest). */
  onClose: () => void;
  /** Wywoływane, gdy animacja wyjścia się skończyła — wtedy toast można zdjąć z listy. */
  onExited?: () => void;
  /** Rodzaj powiadomienia albo "loading". Domyślnie "info". */
  variant?: ToastVariantOrLoading;
  /** Nagłówek powiadomienia. */
  title?: ReactNode;
  /** Treść powiadomienia. */
  children?: ReactNode;
  /** Slot na akcję, np. przycisk "Undo". */
  action?: ReactNode;
  /** Czas do automatycznego zamknięcia, w ms; 0 wyłącza autozamykanie. Domyślnie 4000.
      Nie tyka w stanie "loading" ani gdy stos jest najechany, w fokusie lub przeciągany. */
  duration?: number;
  /** Ile toastów widać w stosie; starsze czekają za nimi. Domyślnie 3.
      Stos bierze limit z najnowszego toastu. */
  limit?: number;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  axis: 'x' | 'y' | null;
}

/** Toast / Snackbar — ulotne powiadomienie; nowe trafiają na przód stosu w prawym dolnym rogu. */
export const Toast = function Toast({
  open,
  onClose,
  onExited,
  variant = 'info',
  title,
  children,
  action,
  duration = 4000,
  limit = TOAST_DEFAULT_LIMIT,
  className,
  style,
  tabIndex,
  onKeyDown,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onClickCapture,
  ...rest
}: ToastProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const bodyId = useId();
  const timerRef = useRef<number | null>(null);
  const remainingRef = useRef(duration);
  const onCloseRef = useRef(onClose);
  const onExitedRef = useRef(onExited);
  const everMountedRef = useRef(false);

  const subscribe = useCallback((listener: () => void) => toastStack.subscribe(listener), []);
  const getView = useCallback(() => toastStack.getView(id), [id]);
  const getPaused = useCallback(() => toastStack.isPaused(), []);
  const view = useSyncExternalStore(subscribe, getView, getView);
  const paused = useSyncExternalStore(subscribe, getPaused, getPaused);

  const mounted = useDelayedUnmount(open, EXIT_MS + 40);
  const closing = mounted && !open;
  const loading = variant === 'loading';
  const [entered, setEntered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [swipeDir, setSwipeDir] = useState<'right' | 'down' | null>(null);
  const dragRef = useRef<DragState | null>(null);
  // Gest zakończony puszczeniem kończy się klikiem na tym, co jest pod palcem — ten klik trzeba połknąć.
  const suppressClickRef = useRef(false);

  useEffect(() => {
    onCloseRef.current = onClose;
    onExitedRef.current = onExited;
  });

  // Rejestracja w stosie w layout effect — pozycja jest znana przed pierwszym malowaniem.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    return toastStack.mount(id, el, limit);
    // limit zmienia się przez setLimit niżej; tu chodzi tylko o cykl życia w DOM.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, mounted]);

  useEffect(() => {
    toastStack.setLimit(id, limit);
  }, [id, limit]);

  useEffect(() => {
    toastStack.setClosing(id, closing);
  }, [id, closing]);

  // Wejście: pierwszą klatkę toast stoi poniżej krawędzi (modyfikator --enter), potem znika
  // i transform płynie na miejsce. Odczyt układu wymusza przeliczenie stylu startowego.
  useLayoutEffect(() => {
    if (entered || !ref.current) return;
    ref.current.getBoundingClientRect();
    setEntered(true);
  }, [entered]);

  // Po zniknięciu (koniec animacji wyjścia) mówimy właścicielowi, że może zdjąć toast z listy.
  useEffect(() => {
    if (mounted) {
      everMountedRef.current = true;
      return;
    }
    if (everMountedRef.current) {
      everMountedRef.current = false;
      onExitedRef.current?.();
    }
  }, [mounted]);

  // Ponowne otwarcie tego samego toastu rusza od czystego stanu gestu.
  useEffect(() => {
    if (!open) return;
    setSwipeDir(null);
    setDrag(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Fokus na zamykanym toaście przenosimy na sąsiedni — nie ginie w <body>.
  useEffect(() => {
    const el = ref.current;
    if (closing && el && el.contains(document.activeElement)) toastStack.focusNeighbor(id);
  }, [id, closing]);

  // Autozamykanie. Pełny czas liczony od otwarcia albo od końca ładowania;
  // pauza (hover, fokus, przeciąganie) zapamiętuje pozostały czas i wraca do niego.
  useEffect(() => {
    remainingRef.current = duration;
  }, [open, duration, loading]);

  useEffect(() => {
    clearTimer(timerRef);
    if (!open || duration <= 0 || loading || paused) return undefined;
    const startedAt = performance.now();
    timerRef.current = window.setTimeout(() => onCloseRef.current?.(), Math.max(0, remainingRef.current));
    return () => {
      clearTimer(timerRef);
      remainingRef.current -= performance.now() - startedAt;
    };
  }, [open, duration, loading, paused]);

  useEffect(() => () => clearTimer(timerRef), []);

  function setDrag(x: number, y: number) {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--creu-toast-drag-x', `${x}px`);
    el.style.setProperty('--creu-toast-drag-y', `${y}px`);
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.key !== 'Escape') return;
    event.preventDefault();
    onCloseRef.current?.();
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event);
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    // Gest nie startuje na przyciskach i linkach — klik w nie ma być kliknięciem.
    if ((event.target as Element).closest?.(INTERACTIVE_SELECTOR)) return;
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, axis: null };
    suppressClickRef.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    let dx = event.clientX - drag.startX;
    let dy = event.clientY - drag.startY;
    if (!drag.axis) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
      // Oś ustalamy raz, po przekroczeniu progu — klik działa normalnie.
      drag.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      capturePointer(event.currentTarget, event.pointerId);
      suppressClickRef.current = true;
      setDragging(true);
      toastStack.setDragging(id, true);
    }
    // Wzdłuż osi toast idzie za palcem; w stronę środka ekranu jest tłumiony.
    if (drag.axis === 'x') {
      dy = 0;
      if (dx < 0) dx *= DAMPING;
    } else {
      dx = 0;
      if (dy < 0) dy *= DAMPING;
    }
    setDrag(dx, dy);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.type === 'pointerup') onPointerUp?.(event);
    else onPointerCancel?.(event);
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    setDragging(false);
    toastStack.setDragging(id, false);
    if (drag.axis) swallowNextClick();
    const cancelled = event.type === 'pointercancel';
    const direction =
      !cancelled && drag.axis === 'x' && dx >= SWIPE_COMMIT_PX ? 'right'
        : !cancelled && drag.axis === 'y' && dy >= SWIPE_COMMIT_PX ? 'down'
          : null;
    if (direction) {
      // Przesunięcie z gestu zostaje w zmiennych — animacja wyjścia rusza z miejsca, gdzie puszczono.
      setSwipeDir(direction);
      onCloseRef.current?.();
      return;
    }
    setSwipeDir(null);
    setDrag(0, 0); // nie doszarpnięty — wraca na miejsce
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    onClickCapture?.(event);
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  if (!mounted) return null;

  // Krytyczne komunikaty czytniki ekranu zgłaszają od razu; reszta uprzejmie.
  const role = variant === 'destructive' ? 'alert' : 'status';

  const classes = ['creu-toast', `creu-toast--${variant}`];
  if (view.behind) classes.push('creu-toast--behind');
  if (view.waiting) classes.push('creu-toast--waiting');
  // Chmura: pierwszy toast za limitem — w rozwiniętym stosie widoczny, ale dekoracyjny.
  if (view.ghost) classes.push('creu-toast--ghost');
  if (closing) classes.push('creu-toast--closing');
  if (!entered) classes.push('creu-toast--enter');
  if (dragging) classes.push('creu-toast--dragging');
  if (className) classes.push(className);

  // Pozycja w stosie jako zmienne CSS — geometria liczy się w arkuszu, nie w Reactie.
  const stackStyle = {
    ...style,
    '--creu-toast-index': String(view.index),
    '--creu-toast-lift': `${view.offset}px`,
    '--creu-toast-front-height': `${view.frontHeight}px`,
  } as CSSProperties;

  return createPortal(
    <div
      ref={ref}
      role={role}
      aria-atomic="true"
      aria-busy={loading || undefined}
      aria-labelledby={title != null ? titleId : undefined}
      aria-describedby={children != null ? bodyId : undefined}
      tabIndex={tabIndex ?? (view.waiting ? -1 : 0)}
      // Czekające (z chmurą włącznie) są inert i ukryte dla czytników — stają się interaktywne,
      // gdy wsuną się przed limit.
      inert={view.waiting}
      aria-hidden={view.waiting || undefined}
      data-swipe={swipeDir ?? undefined}
      className={classes.join(' ')}
      style={stackStyle}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={handleClickCapture}
      {...rest}
    >
      <div className="creu-toast__inner">
        <span className="creu-toast__icon" aria-hidden>
          {loading ? <Loader size="sm" /> : defaultIcons[variant]}
        </span>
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
      </div>
    </div>,
    toastStack.getContainer(),
  );
};

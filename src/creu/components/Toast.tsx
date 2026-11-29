// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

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

/** Notification kind — picks the color and the default icon. */
export type ToastVariant = 'info' | 'success' | 'warning' | 'destructive';
/** Variant including the loading state: "loading" shows a spinner and never starts the timer. */
export type ToastVariantOrLoading = ToastVariant | 'loading';

/** Minimum movement before we treat it as a drag rather than a click. */
const DRAG_THRESHOLD_PX = 8;
/** Offset toward the screen edge past which releasing closes the toast. */
const SWIPE_COMMIT_PX = 40;
/** Movement toward the screen center is damped — the toast pulls back as if on a rubber band. */
const DAMPING = 0.3;
/** Exit animation duration — must match --creu-toast-duration in Toast.css. */
const EXIT_MS = 360;

const INTERACTIVE_SELECTOR = 'button, a, input, textarea, select, [role="button"]';

const defaultIcons: Record<ToastVariant, ReactNode> = {
  info: <IconInfoCircle size={18} />,
  success: <IconCircleCheck size={18} />,
  warning: <IconAlertTriangle size={18} />,
  destructive: <IconCircleX size={18} />,
};

/** setPointerCapture throws when the pointer is no longer active — the drag then simply runs uncaptured. */
const capturePointer = (element: HTMLElement, pointerId: number) => {
  try {
    element.setPointerCapture(pointerId);
  } catch {
    // The pointer vanished between events — not a state error.
  }
};

const clearTimer = (timerRef: { current: number | null }) => {
  if (timerRef.current !== null) {
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
  }
};

/** A click right after a gesture must not land on whatever sits under the toast — a closing toast is already
    pointer-events: none, so the click goes to the element beneath. We swallow it at the document level;
    the listener goes away after the first click, the next pointerdown, or 400 ms. */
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
  /** Whether the notification is visible — fully controlled. */
  open: boolean;
  /** Called when closing is requested (timer, close button, action, Escape, gesture). */
  onClose: () => void;
  /** Called once the exit animation has finished — from then on the toast can be removed from the list. */
  onExited?: () => void;
  /** Notification kind or "loading". Defaults to "info". */
  variant?: ToastVariantOrLoading;
  /** Notification title. */
  title?: ReactNode;
  /** Notification body. */
  children?: ReactNode;
  /** Slot for an action, e.g. an "Undo" button. */
  action?: ReactNode;
  /** Time until auto-close, in ms; 0 disables auto-close. Defaults to 4000.
      Doesn't tick in the "loading" state or while the stack is hovered, focused or being dragged. */
  duration?: number;
  /** How many toasts are visible in the stack; older ones wait behind them. Defaults to 3.
      The stack takes its limit from the newest toast. */
  limit?: number;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  axis: 'x' | 'y' | null;
}

/** Toast / Snackbar — an ephemeral notification; new ones land at the front of the stack in the bottom-right corner. */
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
  // A gesture ending in a release ends up as a click on whatever is under the finger — that click must be swallowed.
  const suppressClickRef = useRef(false);

  useEffect(() => {
    onCloseRef.current = onClose;
    onExitedRef.current = onExited;
  });

  // Register with the stack in a layout effect — the position is known before the first paint.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    return toastStack.mount(id, el, limit);
    // limit is updated through setLimit below; only the DOM lifecycle matters here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, mounted]);

  useEffect(() => {
    toastStack.setLimit(id, limit);
  }, [id, limit]);

  useEffect(() => {
    toastStack.setClosing(id, closing);
  }, [id, closing]);

  // Entrance: on the first frame the toast sits below the edge (--enter modifier), then it clears
  // and the transform eases into place. A layout read forces the starting style to compute.
  useLayoutEffect(() => {
    if (entered || !ref.current) return;
    ref.current.getBoundingClientRect();
    setEntered(true);
  }, [entered]);

  // After unmounting (exit animation done) we tell the owner it can drop the toast from the list.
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

  // Reopening the same toast starts from a clean gesture state.
  useEffect(() => {
    if (!open) return;
    setSwipeDir(null);
    setDrag(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Focus on a closing toast moves to its neighbor — it must not fall back to <body>.
  useEffect(() => {
    const el = ref.current;
    if (closing && el && el.contains(document.activeElement)) toastStack.focusNeighbor(id);
  }, [id, closing]);

  // Auto-close. The full time runs from opening or from the end of loading;
  // a pause (hover, focus, dragging) remembers the remaining time and resumes from it.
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
    // Gestures don't start on buttons and links — clicking them should stay a plain click.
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
      // The axis is picked once, after the threshold is crossed — below it a click still works.
      drag.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      capturePointer(event.currentTarget, event.pointerId);
      suppressClickRef.current = true;
      setDragging(true);
      toastStack.setDragging(id, true);
    }
    // Along the axis the toast follows the finger; toward the screen center it is damped.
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
      // The gesture offset stays in the CSS variables — the exit animation starts from where the toast was released.
      setSwipeDir(direction);
      onCloseRef.current?.();
      return;
    }
    setSwipeDir(null);
    setDrag(0, 0); // not committed — returns to its place
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    onClickCapture?.(event);
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  if (!mounted) return null;

  // Screen readers announce critical messages immediately; the rest politely.
  const role = variant === 'destructive' ? 'alert' : 'status';

  const classes = ['creu-toast', `creu-toast--${variant}`];
  if (view.behind) classes.push('creu-toast--behind');
  if (view.waiting) classes.push('creu-toast--waiting');
  // Ghost: the first toast past the limit — visible in the expanded stack, but decorative.
  if (view.ghost) classes.push('creu-toast--ghost');
  if (closing) classes.push('creu-toast--closing');
  if (!entered) classes.push('creu-toast--enter');
  if (dragging) classes.push('creu-toast--dragging');
  if (className) classes.push(className);

  // Stack position as CSS variables — geometry is computed in the stylesheet, not in React.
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
      // Waiting toasts (ghost included) are inert and hidden from readers — they become interactive
      // once they move in front of the limit.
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

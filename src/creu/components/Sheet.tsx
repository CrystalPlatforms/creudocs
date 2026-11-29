// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useId, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { lockScroll, unlockScroll, trapTabKey, useDelayedUnmount } from './overlay';
import './Sheet.css';

export interface SheetProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose' | 'title'> {
  /** Whether the sheet is open — fully controlled mode. */
  open: boolean;
  /** Called when a close is requested (Escape, backdrop click). */
  onClose: () => void;
  /** Sheet title. */
  title?: ReactNode;
  /** Supporting text below the title. */
  description?: ReactNode;
  /** Sheet content. */
  children?: ReactNode;
  /** Footer with actions, usually buttons. */
  footer?: ReactNode;
  /** Maximum content height. Defaults to "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Shows the handle at the top of the sheet. Defaults to true. */
  showHandle?: boolean;
  /** Screen reader label for the sheet, used when there is no title. Defaults to "Sheet". */
  'aria-label'?: string;
}

/** Sheet — a mobile-style panel sliding up from the bottom of the screen, with a handle and a rounded top edge. */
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

  // Dragging the handle down dismisses the sheet.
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

  // The panel only enters the DOM on the next render (useDelayedUnmount), so focus
  // is set from here rather than in the [open] effect — there the rAF still hit an empty ref.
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
      // We keep dragDy — the exit animation starts from the current position.
      onClose();
      return;
    }
    if (dy < 8) {
      setDragDy(0);
      onClose();
      return;
    }
    setDragDy(0); // not flicked hard enough — moves back into place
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

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useId, useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './IconButton';
import { IconX } from './icons';
import { lockScroll, unlockScroll, trapTabKey, useDelayedUnmount } from './overlay';
import './Drawer.css';

/** Edge the panel slides out from. */
export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

export interface DrawerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose' | 'title'> {
  /** Whether the panel is open — fully controlled mode. */
  open: boolean;
  /** Called when closing is requested (Escape, backdrop click, close button). */
  onClose: () => void;
  /** Side the panel slides in from. Defaults to "right". */
  side?: DrawerSide;
  /** Panel size. Defaults to "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Title in the panel header. */
  title?: ReactNode;
  /** Panel content. */
  children?: ReactNode;
  /** Footer with actions, usually buttons. */
  footer?: ReactNode;
  /** Shows a close button. Defaults to true. */
  showClose?: boolean;
  /** Screen-reader label for the panel when there is no title. Defaults to "Drawer". */
  'aria-label'?: string;
}

/** Drawer — a panel sliding out from the screen edge over a dimmed backdrop. */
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

  // The panel only enters the DOM on the next render (useDelayedUnmount), so focus
  // is set from here instead of the [open] effect — there the rAF still hit an empty ref.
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

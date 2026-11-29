// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useId, useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './IconButton';
import { IconX } from './icons';
import { lockScroll, unlockScroll, trapTabKey, useDelayedUnmount } from './overlay';
import './Dialog.css';

/** Dialog window size. */
export type DialogSize = 'sm' | 'md' | 'lg';

export interface DialogProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose' | 'title'> {
  /** Whether the dialog is open — fully controlled mode. */
  open: boolean;
  /** Called when closing is requested (Escape, backdrop click, close button). */
  onClose: () => void;
  /** Dialog title. */
  title?: ReactNode;
  /** Helper text under the title. */
  description?: ReactNode;
  /** Dialog content. */
  children?: ReactNode;
  /** Footer with actions, usually buttons. */
  footer?: ReactNode;
  /** Dialog size. Defaults to "md". */
  size?: DialogSize;
  /** Whether Escape and a backdrop click close the dialog. Defaults to true. */
  dismissible?: boolean;
  /** Shows a close button in the header. Defaults to true. */
  showClose?: boolean;
  /** Screen-reader label for the dialog when there is no title. Defaults to "Dialog". */
  'aria-label'?: string;
}

/** Modal dialog (Dialog / Modal) — a panel over a dimmed page backdrop. */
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

  // Focus moves into the panel and the page stops scrolling; on close, focus returns to the trigger.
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

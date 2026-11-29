// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useId, useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './Button';
import { lockScroll, unlockScroll, trapTabKey, useDelayedUnmount } from './overlay';
import type { DialogSize } from './Dialog';
import './AlertDialog.css';

export interface AlertDialogProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose' | 'title'> {
  /** Whether the dialog is open — fully controlled mode. */
  open: boolean;
  /** Called when a close is requested (Escape, Cancel, confirm). */
  onClose: () => void;
  /** Dialog title. */
  title: ReactNode;
  /** Question body — describe the consequences. */
  children?: ReactNode;
  /** Confirm button label. Defaults to "Confirm". */
  confirmLabel?: string;
  /** Cancel button label. Defaults to "Cancel". */
  cancelLabel?: string;
  /** Called on confirm; the dialog then closes. */
  onConfirm?: () => void;
  /** Destructive action — red confirm button. Defaults to true. */
  destructive?: boolean;
  /** Disables the confirm button, e.g. until a phrase is typed. */
  confirmDisabled?: boolean;
  /** Dialog size. Defaults to "sm". */
  size?: DialogSize;
  /** Dialog label for screen readers. Defaults to "Alert". */
  'aria-label'?: string;
}

/** Alert Dialog — insistent confirmation dialog; does not close on backdrop click. */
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

  // Focus starts on the cancel button — the safest action.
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

  // The panel only enters the DOM on the next render (useDelayedUnmount), so focusing
  // Cancel happens here rather than in the [open] effect — there the rAF still hit an empty ref.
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

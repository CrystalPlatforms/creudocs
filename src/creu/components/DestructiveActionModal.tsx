// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { cloneElement, useEffect, useId, useRef, useState } from 'react';
import type { AriaAttributes, HTMLAttributes, MouseEventHandler, ReactElement, ReactNode } from 'react';
import { AlertDialog } from './AlertDialog';
import type { DialogSize } from './Dialog';
import { Input } from './Input';
import { useDelayedUnmount } from './overlay';
import './DestructiveActionModal.css';

/** Trigger: any clickable element (button or link) that accepts ARIA attributes. */
export type DestructiveActionTrigger = ReactElement<{
  onClick?: MouseEventHandler<HTMLElement>;
  'aria-haspopup'?: AriaAttributes['aria-haspopup'];
  'aria-expanded'?: AriaAttributes['aria-expanded'];
}>;

export interface DestructiveActionModalProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'open'> {
  /** Element that opens the modal on click, e.g. <Button variant="destructive" />. */
  trigger?: DestructiveActionTrigger;
  /** Whether the modal is open — fully controlled mode. Without it, the component keeps its own state. */
  open?: boolean;
  /** Called when an open-state change is requested (trigger click, Escape, Cancel, confirm). */
  onOpenChange?: (open: boolean) => void;
  /** Modal title. */
  title: ReactNode;
  /** Description of the action's consequences. */
  body?: ReactNode;
  /** Confirm button label. Defaults to "Delete". */
  confirmLabel?: string;
  /** Cancel button label. Defaults to "Cancel". */
  cancelLabel?: string;
  /** Called after confirmation; the modal then closes. */
  onConfirm?: () => void;
  /** "Type to confirm" mode: the confirm button unlocks once this phrase is typed
   *  (case-insensitive, ignoring surrounding whitespace). */
  confirmPhrase?: string;
  /** Modal size. Defaults to "sm". */
  size?: DialogSize;
}

const matchesPhrase = (typed: string, phrase: string): boolean =>
  typed.trim().toLowerCase() === phrase.trim().toLowerCase();

/**
 * Destructive Action Modal — confirmation dialog for a critical action, built on AlertDialog.
 * The safe action (Cancel) gets focus; Escape and Cancel close with no effect; focus returns
 * to the trigger. In type-to-confirm mode the text field takes focus and the confirm button
 * stays disabled until the typed text matches the phrase.
 */
export function DestructiveActionModal({
  trigger,
  open,
  onOpenChange,
  title,
  body,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  onConfirm,
  confirmPhrase,
  size = 'sm',
  className,
  ...rest
}: DestructiveActionModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = open ?? internalOpen;
  const [typed, setTyped] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const requestOpen = (next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  // Changing the phrase or closing the modal clears the typed text.
  useEffect(() => {
    if (!isOpen) setTyped('');
  }, [isOpen, confirmPhrase]);

  // In type-to-confirm mode focus goes to the field — after AlertDialog, which places it on Cancel
  // (child effects run before parent effects), and only once the panel is in the DOM.
  // The confirm button is disabled then, so this is a safe starting point.
  const mounted = useDelayedUnmount(isOpen);
  useEffect(() => {
    if (!isOpen || !mounted || confirmPhrase == null) return;
    inputRef.current?.focus();
  }, [isOpen, mounted, confirmPhrase]);

  const triggerNode = trigger
    ? cloneElement(trigger, {
        'aria-haspopup': 'dialog',
        'aria-expanded': isOpen,
        onClick: (event) => {
          trigger.props.onClick?.(event);
          if (!event.defaultPrevented) requestOpen(true);
        },
      })
    : null;

  return (
    <>
      {triggerNode}
      <AlertDialog
        open={isOpen}
        onClose={() => requestOpen(false)}
        onConfirm={onConfirm}
        title={title}
        confirmLabel={confirmLabel}
        cancelLabel={cancelLabel}
        destructive
        confirmDisabled={confirmPhrase != null && !matchesPhrase(typed, confirmPhrase)}
        size={size}
        className={className}
        {...rest}
      >
        {body}
        {confirmPhrase != null ? (
          <span className="creu-destructive-action__confirm">
            <label className="creu-destructive-action__label" htmlFor={inputId}>
              Type <strong>{confirmPhrase}</strong> to confirm
            </label>
            <Input
              ref={inputRef}
              id={inputId}
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
            />
          </span>
        ) : null}
      </AlertDialog>
    </>
  );
}

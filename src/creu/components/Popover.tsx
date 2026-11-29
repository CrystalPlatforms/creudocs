// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import './Popover.css';

/** Panel position relative to the trigger. */
export type PopoverPlacement =
  | 'bottom-start'
  | 'bottom-end'
  | 'top-start'
  | 'top-end';

export interface PopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick' | 'onOpenChange' | 'content'> {
  /** Trigger style — same as Button. Defaults to "bordered". */
  variant?: ButtonVariant;
  /** Trigger size. Defaults to "md"; overridden by ButtonGroup. */
  size?: ButtonSize;
  /** Trigger text. */
  children?: ReactNode;
  /** Panel content. */
  content: ReactNode;
  /** Panel placement. Defaults to "bottom-start". */
  placement?: PopoverPlacement;
  /** Panel width in px; fits the content by default. */
  width?: number;
  /** Label for the panel and the icon-only trigger for screen readers. Defaults to "Popover". */
  'aria-label'?: string;
  /** Called on every open-state change. */
  onOpenChange?: (open: boolean) => void;
  /** Disables the trigger. */
  disabled?: boolean;
}

/** Popover — a floating panel with arbitrary content, anchored to its trigger. */
export const Popover = function Popover({
  variant = 'bordered',
  size,
  children,
  content,
  placement = 'bottom-start',
  width,
  'aria-label': ariaLabel,
  onOpenChange,
  disabled,
  className,
  ...rest
}: PopoverProps) {
  const group = useContext(ButtonGroupContext);
  const resolvedSize = size ?? group.size ?? 'md';

  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [flipUp, setFlipUp] = useState(false);
  const panelId = useId();

  const setOpenState = useCallback((next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  }, [onOpenChange]);

  // Clicking outside the component closes the panel.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpenState(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, setOpenState]);

  // The panel opens below; when there is no room below but room above, it flips up.
  useLayoutEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const root = rootRef.current;
    if (!panel || !root) return;
    const rootRect = root.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rootRect.bottom;
    const spaceAbove = rootRect.top;
    setFlipUp(spaceBelow < panel.offsetHeight + 8 && spaceAbove > spaceBelow);
  }, [open]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpenState(false);
    }
  };

  const classes = ['creu-popover', `creu-popover--${variant}`, `creu-popover--${resolvedSize}`];
  if (open) classes.push('creu-popover--open');
  if (className) classes.push(className);

  const vertical = flipUp ? 'top' : 'bottom';
  const horizontal = placement.endsWith('end') ? 'end' : 'start';

  const panelLabel = ariaLabel ?? 'Popover';
  const triggerLabel = ariaLabel ?? (children == null || children === false ? 'Popover' : undefined);

  return (
    <div ref={rootRef} className={classes.join(' ')} onKeyDown={onKeyDown} {...rest}>
      <button
        type="button"
        className="creu-popover__trigger"
        onClick={() => setOpenState(!open)}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={triggerLabel}
      >
        <span className="creu-popover__label">{children}</span>
      </button>
      {open ? (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label={panelLabel}
          className={[
            'creu-popover__panel',
            `creu-popover__panel--${vertical}-${horizontal}`,
          ].join(' ')}
          style={width != null ? { width } : undefined}
        >
          {content}
        </div>
      ) : null}
    </div>
  );
};

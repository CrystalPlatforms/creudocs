// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useState } from 'react';
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import './Chip.css';

export type ChipVariant = 'bordered' | 'plain' | 'accent' | 'destructive';
export type ChipSize = 'sm' | 'md';

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  /** Style — same as Button. Defaults to "bordered". */
  variant?: ChipVariant;
  /** Size. Defaults to "md". */
  size?: ChipSize;
  /** Selected state — controlled mode. */
  selected?: boolean;
  /** Initial state — uncontrolled mode. */
  defaultSelected?: boolean;
  /** Called after the selection changes. */
  onSelectedChange?: (selected: boolean) => void;
  /** Element before the text, e.g. an icon. */
  leading?: ReactNode;
  /** Shows a remove button (✕) and calls it when clicked
   *  (the handler receives the event, so stopPropagation is possible). */
  onRemove?: MouseEventHandler<HTMLButtonElement>;
  /** Remove button label for screen readers. Defaults to "Remove". */
  removeLabel?: string;
  /** Chip click action (without it the chip is not clickable, unless it selects). */
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

const variantClass: Record<ChipVariant, string> = {
  bordered: 'creu-chip--bordered',
  plain: 'creu-chip--plain',
  accent: 'creu-chip--accent',
  destructive: 'creu-chip--destructive',
};

const sizeClass: Record<ChipSize, string> = {
  sm: 'creu-chip--sm',
  md: 'creu-chip--md',
};

export function Chip({
  variant = 'bordered',
  size = 'md',
  selected,
  defaultSelected,
  onSelectedChange,
  leading,
  onRemove,
  removeLabel = 'Remove',
  disabled,
  className,
  children,
  onClick,
  type,
  ...rest
}: ChipProps) {
  const [internalSelected, setInternalSelected] = useState(defaultSelected ?? false);
  const selectable = selected !== undefined || onSelectedChange !== undefined || defaultSelected !== undefined;
  const isSelected = selected ?? internalSelected;
  const interactive = selectable || onClick !== undefined;

  const classes = ['creu-chip', variantClass[variant], sizeClass[size]];
  if (isSelected) classes.push('creu-chip--selected');
  if (className) classes.push(className);

  const body = (
    <>
      {leading ? <span className="creu-chip__icon">{leading}</span> : null}
      <span className="creu-chip__label">{children}</span>
    </>
  );

  return (
    <span
      className={classes.join(' ')}
      data-selected={isSelected || undefined}
      {...rest}
    >
      {interactive ? (
        <button
          type="button"
          className="creu-chip__main"
          aria-pressed={selectable ? isSelected : undefined}
          disabled={disabled}
          onClick={(event) => {
            onClick?.(event);
            if (event.defaultPrevented) return;
            if (selectable) {
              const next = !isSelected;
              setInternalSelected(next);
              onSelectedChange?.(next);
            }
          }}
        >
          {body}
        </button>
      ) : (
        <span className="creu-chip__main">{body}</span>
      )}
      {onRemove ? (
        <button
          type="button"
          className="creu-chip__remove"
          aria-label={removeLabel}
          disabled={disabled}
          onClick={onRemove}
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
          </svg>
        </button>
      ) : null}
    </span>
  );
}

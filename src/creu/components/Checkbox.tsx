// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useEffect, useRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import './Checkbox.css';

export type CheckboxSize = 'sm' | 'md';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Size. Defaults to "md". */
  size?: CheckboxSize;
  /** Indeterminate state — a horizontal dash instead of a checkmark (e.g. "select some"). */
  indeterminate?: boolean;
  /** Called after the state changes (alongside the native onChange). */
  onCheckedChange?: (checked: boolean) => void;
  /** Label next to the box. */
  children?: ReactNode;
}

const sizeClass: Record<CheckboxSize, string> = {
  sm: 'creu-checkbox--sm',
  md: 'creu-checkbox--md',
};

/** Checkbox — a native input hidden under the tile, so clicking,
 *  keyboard and forms behave as the browser intends, while the look comes from Creu. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { size = 'md', indeterminate, onCheckedChange, disabled, className, children, ...rest },
  ref,
) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate === true;
  }, [indeterminate]);

  const setRefs = (node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  const classes = ['creu-checkbox', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <label className={classes.join(' ')} data-disabled={disabled || undefined}>
      <input
        ref={setRefs}
        type="checkbox"
        className="creu-checkbox__input"
        disabled={disabled}
        onChange={(event) => onCheckedChange?.(event.target.checked)}
        {...rest}
      />
      <span className="creu-checkbox__box" aria-hidden="true" data-indeterminate={indeterminate || undefined}>
        <span className="creu-checkbox__mark" />
      </span>
      {children != null && children !== false ? (
        <span className="creu-checkbox__text">{children}</span>
      ) : null}
    </label>
  );
});

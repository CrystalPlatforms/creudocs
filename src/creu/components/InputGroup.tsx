// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import type { InputSize } from './Input';
import './InputGroup.css';

export interface InputGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Element before the field — an icon or a short text. */
  leading?: ReactNode;
  /** Element after the field — an icon, text, or an action (e.g. revealing the password). */
  trailing?: ReactNode;
  /** Size — should match the size of the Input inside. Defaults to "md". */
  size?: InputSize;
  /** Error state — red border on the container. */
  invalid?: boolean;
  /** Content — usually a single Input. */
  children?: ReactNode;
}

const sizeClass: Record<InputSize, string> = {
  sm: 'creu-input-group--sm',
  md: 'creu-input-group--md',
  lg: 'creu-input-group--lg',
};

/** Container around a field with adornments on its sides — it carries the inset and border,
 *  while the Input inside stays "bare". Focusing the field highlights the whole container. */
export const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(function InputGroup(
  { leading, trailing, size = 'md', invalid, className, children, ...rest },
  ref,
) {
  const classes = ['creu-input-group', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <div
      ref={ref}
      className={classes.join(' ')}
      data-invalid={invalid || undefined}
      {...rest}
    >
      {leading ? (
        <span className="creu-input-group__adornment creu-input-group__adornment--leading">
          {leading}
        </span>
      ) : null}
      {children}
      {trailing ? (
        <span className="creu-input-group__adornment creu-input-group__adornment--trailing">
          {trailing}
        </span>
      ) : null}
    </div>
  );
});

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import './Input.css';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Size. Defaults to "md". */
  size?: InputSize;
  /** Error state — red border and aria-invalid. */
  invalid?: boolean;
}

const sizeClass: Record<InputSize, string> = {
  sm: 'creu-input--sm',
  md: 'creu-input--md',
  lg: 'creu-input--lg',
};

/** Text field — a flat bordered surface, no effects.
 *  Focus thickens the border and floods it with the accent. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'md', invalid, className, ...rest },
  ref,
) {
  const classes = ['creu-input', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <input
      ref={ref}
      className={classes.join(' ')}
      data-invalid={invalid || undefined}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
});

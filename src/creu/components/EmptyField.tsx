// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes, ReactNode } from 'react';
import './EmptyField.css';

export interface EmptyFieldProps extends HTMLAttributes<HTMLSpanElement> {
  /** Placeholder text. Defaults to "No data". */
  children?: ReactNode;
  /** Icon before the text. */
  icon?: ReactNode;
  /** Size. Defaults to "md". */
  size?: 'sm' | 'md';
}

/** Empty Field — a hint that a field, table cell or list has no value. */
export const EmptyField = function EmptyField({
  children = 'No data',
  icon,
  size = 'md',
  className,
  ...rest
}: EmptyFieldProps) {
  const classes = ['creu-empty-field', `creu-empty-field--${size}`];
  if (className) classes.push(className);

  return (
    <span className={classes.join(' ')} {...rest}>
      {icon != null ? <span className="creu-empty-field__icon" aria-hidden>{icon}</span> : null}
      <span className="creu-empty-field__text">{children}</span>
    </span>
  );
};

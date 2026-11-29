// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { LabelHTMLAttributes, ReactNode } from 'react';
import { Typography } from './Typography';
import type { TypographyFamily, TypographyTone } from './Typography';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Label color. Defaults to "default" (inherits). */
  tone?: TypographyTone;
  /** Font family. Defaults to "sans". */
  family?: TypographyFamily;
  /** Truncates a single line with an ellipsis. */
  truncate?: boolean;
  /** Field label. */
  children?: ReactNode;
}

/** Form field label — an alias for Typography (label, sm, weight 500). */
export function Label({
  tone,
  family,
  truncate,
  className,
  ...rest
}: LabelProps) {
  const classes = ['creu-label'];
  if (className) classes.push(className);

  return (
    <Typography
      as="label"
      size="sm"
      weight={500}
      tone={tone}
      family={family}
      truncate={truncate}
      className={classes.join(' ')}
      {...rest}
    />
  );
}

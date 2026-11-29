// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { Typography } from './Typography';
import type { TypographyProps } from './Typography';

export interface TextProps extends Omit<TypographyProps, 'as'> {
  /** Paragraph content. */
  children?: TypographyProps['children'];
}

/** Paragraph text — alias for Typography (p element, md size). */
export function Text({ className, ...rest }: TextProps) {
  const classes = className ? `creu-text ${className}` : 'creu-text';

  return (
    <Typography as="p" className={classes} {...rest} />
  );
}

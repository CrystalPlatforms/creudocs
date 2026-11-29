// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { ElementType } from 'react';
import { Typography } from './Typography';
import type { TypographyProps, TypographySize } from './Typography';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** A heading level maps to a fixed size on the Creu scale. */
const levelSize: Record<HeadingLevel, TypographySize> = {
  1: '4xl',
  2: '3xl',
  3: '2xl',
  4: 'xl',
  5: 'lg',
  6: 'md',
};

export interface HeadingProps extends Omit<TypographyProps, 'size' | 'weight' | 'as'> {
  /** Semantic level h1–h6; also determines the type size. Defaults to 2. */
  level?: HeadingLevel;
}

/** Heading — a semantic alias for Typography (h1–h6, weight 500). */
export function Heading({ level = 2, className, ...rest }: HeadingProps) {
  const classes = className ? `creu-heading ${className}` : 'creu-heading';

  return (
    <Typography
      as={`h${level}` as ElementType}
      size={levelSize[level]}
      weight={500}
      className={classes}
      {...rest}
    />
  );
}

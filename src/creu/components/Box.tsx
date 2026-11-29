// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { ElementType, HTMLAttributes } from 'react';
import { spaceClass } from './space';
import type { CreuSpace } from './space';
import './Box.css';

export type { CreuSpace };
export type BoxSurface = 'plain' | 'raised' | 'inset' | 'bordered';
export type BoxRadius = 'none' | 'sm' | 'md' | 'lg';

export interface BoxProps extends HTMLAttributes<HTMLElement> {
  /** Output element, e.g. "section", "aside", "li". Defaults to "div". */
  as?: ElementType;
  /** Surface look — as in Card. Defaults to "plain" (no background or border). */
  surface?: BoxSurface;
  /** Inner spacing from the scale. Defaults to "md". */
  padding?: CreuSpace;
  /** Corner rounding. Defaults to "md". */
  radius?: BoxRadius;
  /** Adds a border to any surface, e.g. raised. */
  bordered?: boolean;
}

const surfaceClass: Record<BoxSurface, string> = {
  plain: 'creu-box--surface-plain',
  raised: 'creu-box--surface-raised',
  inset: 'creu-box--surface-inset',
  bordered: 'creu-box--surface-bordered',
};

const radiusClass: Record<BoxRadius, string> = {
  none: 'creu-box--radius-none',
  sm: 'creu-box--radius-sm',
  md: 'creu-box--radius-md',
  lg: 'creu-box--radius-lg',
};

/**
 * Box — generic block: spacing, surface, radius. It doesn't lay out children itself
 * (a plain block); it's the primitive the other layout components build on.
 */
export const Box = forwardRef<HTMLElement, BoxProps>(function Box(
  {
    as,
    surface = 'plain',
    padding = 'md',
    radius = 'md',
    bordered = false,
    className,
    ...rest
  },
  ref,
) {
  // Tag unions don't type cleanly with a single ref — cast, as in Item and Typography.
  const Tag = (as ?? 'div') as ElementType;

  const classes = [
    'creu-box',
    surfaceClass[surface],
    spaceClass('box', 'pad', padding),
    radiusClass[radius],
  ];
  if (bordered) classes.push('creu-box--bordered');

  return (
    <Tag ref={ref} className={classes.join(' ')} {...rest} />
  );
});

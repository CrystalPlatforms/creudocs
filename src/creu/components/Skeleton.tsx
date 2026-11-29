// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes } from 'react';
import './Skeleton.css';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Block width — a px number or a CSS unit. Defaults to "100%". */
  width?: number | string;
  /** Block height in px. Defaults to 12. */
  height?: number;
  /** Circle shape — avatar/icon; width = height. Defaults to false. */
  circle?: boolean;
}

/** Skeleton — a blinking block that stands in for content while it loads. */
export const Skeleton = function Skeleton({
  width = '100%',
  height = 12,
  circle = false,
  className,
  ...rest
}: SkeletonProps) {
  const classes = ['creu-skeleton'];
  if (circle) classes.push('creu-skeleton--circle');
  if (className) classes.push(className);

  return (
    <div
      aria-hidden="true"
      className={classes.join(' ')}
      style={circle ? { width: height, height } : { width, height }}
      {...rest}
    />
  );
};

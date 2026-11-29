// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { ElementType, HTMLAttributes } from 'react';
import { spaceClass } from './space';
import type { CreuSpace } from './space';
import './Container.css';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /** Output element, e.g. "header", "main", "footer". Defaults to "div". */
  as?: ElementType;
  /** Maximum content width. Defaults to "md" (760 px). */
  maxWidth?: ContainerSize;
  /** Horizontal spacing from the scale — also applies below the maximum width. Defaults to "md". */
  padding?: CreuSpace;
}

const sizeClass: Record<ContainerSize, string> = {
  sm: 'creu-container--sm',
  md: 'creu-container--md',
  lg: 'creu-container--lg',
  xl: 'creu-container--xl',
  full: 'creu-container--full',
};

/** Container — a centered content column with a constrained width and horizontal padding. */
export const Container = forwardRef<HTMLElement, ContainerProps>(function Container(
  { as, maxWidth = 'md', padding = 'md', className, ...rest },
  ref,
) {
  // The tag union does not type cleanly with a single ref — cast, as in Item and Typography.
  const Tag = (as ?? 'div') as ElementType;

  const classes = ['creu-container', sizeClass[maxWidth], spaceClass('container', 'pad', padding)];
  if (className) classes.push(className);

  return <Tag ref={ref} className={classes.join(' ')} {...rest} />;
});

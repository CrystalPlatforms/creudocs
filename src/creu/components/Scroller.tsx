// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './Scroller.css';

export type ScrollerOrientation = 'horizontal' | 'vertical' | 'both';
export type ScrollerScrollbars = 'always' | 'hover';

export interface ScrollerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Scroll directions. Defaults to "vertical". */
  orientation?: ScrollerOrientation;
  /** Scrollbars: "always" — visible at all times, "hover" — shown on hover or focus. Defaults to "always". */
  scrollbars?: ScrollerScrollbars;
  /** Region name for screen readers; enables role="region". */
  label?: string;
  /** Container height — a px number or a CSS unit. Without it, the height comes from the surrounding layout. */
  height?: number | string;
  /** Scrollable content. */
  children?: ReactNode;
}

/**
 * Scroller (Scroll Area) — a scrollable container with scrollbars in system colors.
 * Native scrollbars are only restyled (webkit + scrollbar-color), never hidden,
 * so touch devices and browsers without support keep their own scrollbars.
 * The region is focusable so it can be scrolled with the keyboard.
 */
export const Scroller = forwardRef<HTMLDivElement, ScrollerProps>(function Scroller(
  { orientation = 'vertical', scrollbars = 'always', label, height, className, style, children, ...rest },
  ref,
) {
  const classes = [
    'creu-scroller',
    `creu-scroller--${orientation}`,
    `creu-scroller--scrollbars-${scrollbars}`,
  ];
  if (className) classes.push(className);

  return (
    <div
      ref={ref}
      className={classes.join(' ')}
      role={label ? 'region' : undefined}
      aria-label={label}
      tabIndex={0}
      style={height != null ? { height, ...style } : style}
      {...rest}
    >
      {children}
    </div>
  );
});

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes } from 'react';
import './LoadingDots.css';

export interface LoadingDotsProps extends HTMLAttributes<HTMLSpanElement> {
  /** Dot size. Defaults to "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Accessible name for screen readers. Defaults to "Loading". */
  'aria-label'?: string;
}

/** Loading Dots — three dots tapping upward in turn, like a chat typing indicator. */
export const LoadingDots = function LoadingDots({
  size = 'md',
  'aria-label': ariaLabel = 'Loading',
  className,
  ...rest
}: LoadingDotsProps) {
  const classes = ['creu-loading-dots', `creu-loading-dots--${size}`];
  if (className) classes.push(className);

  return (
    <span role="status" aria-label={ariaLabel} className={classes.join(' ')} {...rest}>
      <span className="creu-loading-dots__dot" />
      <span className="creu-loading-dots__dot" />
      <span className="creu-loading-dots__dot" />
    </span>
  );
};

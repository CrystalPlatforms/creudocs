// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes } from 'react';
import './Progress.css';

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Value from 0 to max; ignored in indeterminate mode. */
  value?: number;
  /** Maximum. Defaults to 100. */
  max?: number;
  /** Indeterminate mode — spinning Loader dots instead of the bar. Defaults to false. */
  indeterminate?: boolean;
  /** Bar thickness / dot size. Defaults to "md". */
  size?: 'sm' | 'md';
  /** Accessible name for screen readers. Defaults to "Progress". */
  'aria-label'?: string;
  /** Shows the value next to the bar. */
  showValue?: boolean;
}

/** Progress — a horizontal progress bar. */
export const Progress = function Progress({
  value = 0,
  max = 100,
  indeterminate = false,
  size = 'md',
  'aria-label': ariaLabel = 'Progress',
  showValue = false,
  className,
  ...rest
}: ProgressProps) {
  const classes = ['creu-progress', `creu-progress--${size}`];
  if (className) classes.push(className);

  const clamped = Math.min(Math.max(value, 0), max);
  const percent = Math.round((clamped / max) * 100);

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={indeterminate ? undefined : clamped}
      className={classes.join(' ')}
      {...rest}
    >
      <div className="creu-progress__track">
        <div
          className={indeterminate ? 'creu-progress__fill creu-progress__fill--indeterminate' : 'creu-progress__fill'}
          style={indeterminate ? undefined : { width: `${percent}%` }}
        />
      </div>
      {showValue && !indeterminate ? (
        <span className="creu-progress__value" aria-hidden>{percent}%</span>
      ) : null}
    </div>
  );
};

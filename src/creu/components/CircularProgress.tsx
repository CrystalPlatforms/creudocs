// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { Loader } from './Loader';
import './CircularProgress.css';

export interface CircularProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Value 0..max; ignored in indeterminate mode. */
  value?: number;
  /** Maximum. Defaults to 100. */
  max?: number;
  /** Indeterminate mode — the ring spins. Defaults to false. */
  indeterminate?: boolean;
  /** Diameter in px. Defaults to 36. */
  size?: number;
  /** Accessible name for screen readers. Defaults to "Progress". */
  'aria-label'?: string;
  /** Content inside the ring, e.g. a number. */
  children?: ReactNode;
}

/** Circular Progress — round progress bar. */
export const CircularProgress = function CircularProgress({
  value = 0,
  max = 100,
  indeterminate = false,
  size = 36,
  'aria-label': ariaLabel = 'Progress',
  children,
  className,
  ...rest
}: CircularProgressProps) {
  const textId = useId();
  const clamped = Math.min(Math.max(value, 0), max);
  // pathLength=100 — offset computed as a percentage of the circumference, no PI in JS.
  const offset = 100 - Math.round((clamped / max) * 100);

  const classes = ['creu-circle-progress'];
  if (className) classes.push(className);

  // Indeterminate mode — the Loader dots spin instead of the ring.
  if (indeterminate) {
    return (
      <span
        role="status"
        aria-label={ariaLabel}
        className={classes.join(' ')}
        style={{ width: size, height: size }}
        {...(rest as HTMLAttributes<HTMLSpanElement>)}
      >
        <Loader size={size <= 24 ? 'sm' : size >= 48 ? 'lg' : 'md'} />
      </span>
    );
  }

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-describedby={children != null ? textId : undefined}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={indeterminate ? undefined : clamped}
      className={classes.join(' ')}
      style={{ width: size, height: size }}
      {...rest}
    >
      <svg viewBox="0 0 36 36" aria-hidden className="creu-circle-progress__svg">
        <circle
          className="creu-circle-progress__track"
          cx="18"
          cy="18"
          r="15.5"
          pathLength={100}
        />
        <circle
          className="creu-circle-progress__fill"
          cx="18"
          cy="18"
          r="15.5"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset={indeterminate ? 75 : offset}
        />
      </svg>
      {children != null ? (
        <span id={textId} className="creu-circle-progress__text">{children}</span>
      ) : null}
    </div>
  );
};

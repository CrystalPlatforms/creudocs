import type { HTMLAttributes } from 'react';
import './Progress.css';

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Wartość 0..max; ignorowana w trybie indeterminate. */
  value?: number;
  /** Maksimum. Domyślnie 100. */
  max?: number;
  /** Tryb nieokreślony — zamiast paska wirują kropki Loadera. Domyślnie false. */
  indeterminate?: boolean;
  /** Grubość paska / wielkość kropek. Domyślnie "md". */
  size?: 'sm' | 'md';
  /** Dostępna nazwa dla czytników ekranu. Domyślnie "Progress". */
  'aria-label'?: string;
  /** Pokazuje liczbę obok paska. */
  showValue?: boolean;
}

/** Progress — poziomy pasek postępu. */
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

import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { Loader } from './Loader';
import './CircularProgress.css';

export interface CircularProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Wartość 0..max; ignorowana w trybie indeterminate. */
  value?: number;
  /** Maksimum. Domyślnie 100. */
  max?: number;
  /** Tryb nieokreślony — pierścień wiruje. Domyślnie false. */
  indeterminate?: boolean;
  /** Średnica w px. Domyślnie 36. */
  size?: number;
  /** Dostępna nazwa dla czytników ekranu. Domyślnie "Progress". */
  'aria-label'?: string;
  /** Treść w środku pierścienia, np. liczba. */
  children?: ReactNode;
}

/** Circular Progress — okrągły pasek postępu. */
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
  // pathLength=100 — offset liczony w procentach obwodu, bez PI w JS.
  const offset = 100 - Math.round((clamped / max) * 100);

  const classes = ['creu-circle-progress'];
  if (className) classes.push(className);

  // Tryb nieokreślony — zamiast pierścienia wirują kropki Loadera.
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

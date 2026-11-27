import type { HTMLAttributes } from 'react';
import './LoadingDots.css';

export interface LoadingDotsProps extends HTMLAttributes<HTMLSpanElement> {
  /** Rozmiar kropek. Domyślnie "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Dostępna nazwa dla czytników ekranu. Domyślnie "Loading". */
  'aria-label'?: string;
}

/** Loading Dots — trzy kropki „stukające" po kolei do góry, jak wskaźnik pisania na czacie. */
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

import type { HTMLAttributes } from 'react';
import './Loader.css';

export interface LoaderProps extends HTMLAttributes<HTMLSpanElement> {
  /** Średnica ładowania. Domyślnie "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Dostępna nazwa dla czytników ekranu. Domyślnie "Loading". */
  'aria-label'?: string;
}

/** Loader — wirujące kropki (jak w przycisku w stanie loading). */
export const Loader = function Loader({
  size = 'md',
  'aria-label': ariaLabel = 'Loading',
  className,
  ...rest
}: LoaderProps) {
  const classes = ['creu-loader', `creu-loader--${size}`];
  if (className) classes.push(className);

  return (
    <span role="status" aria-label={ariaLabel} className={classes.join(' ')} {...rest}>
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
    </span>
  );
};

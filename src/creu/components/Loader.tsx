import type { HTMLAttributes } from 'react';
import './Loader.css';

export interface LoaderProps extends HTMLAttributes<HTMLSpanElement> {
  /** Spinner diameter. Defaults to "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Accessible name for screen readers. Defaults to "Loading". */
  'aria-label'?: string;
}

/** Loader — spinning dots (like in a button's loading state). */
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

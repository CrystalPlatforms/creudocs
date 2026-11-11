import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import './Input.css';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Rozmiar. Domyślnie "md". */
  size?: InputSize;
  /** Stan błędu — czerwona ramka i aria-invalid. */
  invalid?: boolean;
}

const sizeClass: Record<InputSize, string> = {
  sm: 'creu-input--sm',
  md: 'creu-input--md',
  lg: 'creu-input--lg',
};

/** Pole tekstowe — płaska powierzchnia z obramowaniem, bez efektów.
 *  Fokus pogrubia ramkę i zalewa ją akcentem. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'md', invalid, className, ...rest },
  ref,
) {
  const classes = ['creu-input', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <input
      ref={ref}
      className={classes.join(' ')}
      data-invalid={invalid || undefined}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
});

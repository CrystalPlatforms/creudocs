import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import type { InputSize } from './Input';
import './InputGroup.css';

export interface InputGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Element przed polem — ikona albo krótki tekst. */
  leading?: ReactNode;
  /** Element za polem — ikona, tekst albo akcja (np. pokazanie hasła). */
  trailing?: ReactNode;
  /** Rozmiar — powinien odpowiadać rozmiarowi Inputa wewnątrz. Domyślnie "md". */
  size?: InputSize;
  /** Stan błędu — czerwona ramka kontenera. */
  invalid?: boolean;
  /** Treść — zwykle pojedynczy Input. */
  children?: ReactNode;
}

const sizeClass: Record<InputSize, string> = {
  sm: 'creu-input-group--sm',
  md: 'creu-input-group--md',
  lg: 'creu-input-group--lg',
};

/** Kontener wokół pola z dodatkami po bokach — to on nosi inset i ramkę,
 *  a Input w środku zostaje "goły". Fokus pola podświetla cały kontener. */
export const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(function InputGroup(
  { leading, trailing, size = 'md', invalid, className, children, ...rest },
  ref,
) {
  const classes = ['creu-input-group', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <div
      ref={ref}
      className={classes.join(' ')}
      data-invalid={invalid || undefined}
      {...rest}
    >
      {leading ? (
        <span className="creu-input-group__adornment creu-input-group__adornment--leading">
          {leading}
        </span>
      ) : null}
      {children}
      {trailing ? (
        <span className="creu-input-group__adornment creu-input-group__adornment--trailing">
          {trailing}
        </span>
      ) : null}
    </div>
  );
});

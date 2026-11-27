import type { HTMLAttributes, ReactNode } from 'react';
import './EmptyField.css';

export interface EmptyFieldProps extends HTMLAttributes<HTMLSpanElement> {
  /** Tekst zastępczy. Domyślnie "No data". */
  children?: ReactNode;
  /** Ikona przed tekstem. */
  icon?: ReactNode;
  /** Rozmiar. Domyślnie "md". */
  size?: 'sm' | 'md';
}

/** Empty Field — podpowiedź o braku wartości w polu, komórce tabeli czy liście. */
export const EmptyField = function EmptyField({
  children = 'No data',
  icon,
  size = 'md',
  className,
  ...rest
}: EmptyFieldProps) {
  const classes = ['creu-empty-field', `creu-empty-field--${size}`];
  if (className) classes.push(className);

  return (
    <span className={classes.join(' ')} {...rest}>
      {icon != null ? <span className="creu-empty-field__icon" aria-hidden>{icon}</span> : null}
      <span className="creu-empty-field__text">{children}</span>
    </span>
  );
};

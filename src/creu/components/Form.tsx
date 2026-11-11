import { forwardRef } from 'react';
import type { FormHTMLAttributes, ReactNode } from 'react';
import './Form.css';

export type FormSize = 'sm' | 'md' | 'lg';

export interface FormProps extends FormHTMLAttributes<HTMLFormElement> {
  /** Odległość między polami. Domyślnie "md". */
  size?: FormSize;
  /** Blokuje wszystkie pola wewnątrz — natywnie, przez fieldset. */
  disabled?: boolean;
  /** Treść formularza — zwykle FormField. */
  children?: ReactNode;
}

/** Formularz — pionowy układ pól z równym odstępem.
 *  Submit zawsze robi preventDefault (strony docs nie przeładowują);
 *  własny handler dostaje zdarzenie po nim. */
export const Form = forwardRef<HTMLFormElement, FormProps>(function Form(
  { size = 'md', disabled, className, children, onSubmit, ...rest },
  ref,
) {
  const classes = ['creu-form', `creu-form--${size}`];
  if (className) classes.push(className);

  return (
    <form
      ref={ref}
      className={classes.join(' ')}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.(event);
      }}
      {...rest}
    >
      <fieldset className="creu-form__fieldset" disabled={disabled || undefined}>
        {children}
      </fieldset>
    </form>
  );
});

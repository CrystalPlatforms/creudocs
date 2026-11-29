// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { FormHTMLAttributes, ReactNode } from 'react';
import './Form.css';

export type FormSize = 'sm' | 'md' | 'lg';

export interface FormProps extends FormHTMLAttributes<HTMLFormElement> {
  /** Spacing between fields. Defaults to "md". */
  size?: FormSize;
  /** Disables every field inside — natively, via fieldset. */
  disabled?: boolean;
  /** Form content — usually FormField. */
  children?: ReactNode;
}

/** Form — vertical field layout with even spacing.
 *  Submit always calls preventDefault (docs pages must not reload);
 *  the custom handler receives the event after that. */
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

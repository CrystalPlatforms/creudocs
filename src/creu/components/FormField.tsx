// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { cloneElement, isValidElement, useId } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { Label } from './Label';
import { Description } from './Description';
import { Typography } from './Typography';
import './FormField.css';

export interface FormFieldProps {
  /** Label text. */
  label?: ReactNode;
  /** Helper text under the field. */
  description?: ReactNode;
  /** Error message — attaches aria-invalid to the control and shows up under the field. */
  error?: ReactNode;
  /** Required field — a star next to the label and aria-required on the control. */
  required?: boolean;
  /** Documentation class, e.g. to size the field in a demo. */
  className?: string;
  /** Field control — a single element (Input, Textarea, Checkbox…).
   *  FormField injects an id and aria attributes into it, so the label
   *  and messages are wired up without hand-writing ids. */
  children?: ReactNode;
}

/** Form field — label, control, description and error in one rhythm.
 *  When the content is a single element, it gets an id, aria-describedby,
 *  aria-invalid and aria-required from us (the control's own props win). */
export function FormField({ label, description, error, required, className, children }: FormFieldProps) {
  const descriptionId = useId();
  const errorId = useId();

  const describedBy = [
    description ? descriptionId : null,
    error ? errorId : null,
  ].filter(Boolean).join(' ') || undefined;

  let control: ReactNode = children;
  if (isValidElement(children)) {
    const child = children as ReactElement<any>;
    control = cloneElement(child, {
      id: child.props.id ?? `creu-field-${descriptionId}`,
      'aria-describedby': child.props['aria-describedby'] ?? describedBy,
      'aria-invalid': child.props['aria-invalid'] ?? (error ? true : undefined),
      'aria-required': child.props['aria-required'] ?? (required ? true : undefined),
    });
  }

  const classes = ['creu-form-field'];
  if (className) classes.push(className);

  return (
    <div className={classes.join(' ')}>
      {label ? (
        <Label className="creu-form-field__label" htmlFor={isValidElement(children) ? ((children.props as any).id ?? `creu-field-${descriptionId}`) : undefined}>
          {label}
          {required ? <span className="creu-form-field__required" aria-hidden="true"> *</span> : null}
        </Label>
      ) : null}
      {control}
      {description ? (
        <Description id={descriptionId} className="creu-form-field__description">
          {description}
        </Description>
      ) : null}
      {error ? (
        <Typography
          as="p"
          size="sm"
          tone="destructive"
          id={errorId}
          role="alert"
          className="creu-form-field__error"
        >
          {error}
        </Typography>
      ) : null}
    </div>
  );
}

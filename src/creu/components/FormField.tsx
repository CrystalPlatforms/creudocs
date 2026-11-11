import { cloneElement, isValidElement, useId } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { Label } from './Label';
import { Description } from './Description';
import { Typography } from './Typography';
import './FormField.css';

export interface FormFieldProps {
  /** Tekst etykiety. */
  label?: ReactNode;
  /** Tekst pomocniczy pod polem. */
  description?: ReactNode;
  /** Komunikat błędu — doczepia aria-invalid do kontrolki i pojawia się pod polem. */
  error?: ReactNode;
  /** Pole wymagane — gwiazdka przy etykiecie i aria-required na kontrolce. */
  required?: boolean;
  /** Klasa dokumentacji, np. do szerokości pola w demie. */
  className?: string;
  /** Kontrolka pola — pojedynczy element (Input, Textarea, Checkbox…).
   *  FormField injectuje do niego id i atrybuty aria, żeby etykieta
   *  i komunikaty były powiązane bez ręcznego klepania id. */
  children?: ReactNode;
}

/** Pole formularza — etykieta, kontrolka, opis i błąd w jednym rytmie.
 *  Gdy treść to pojedynczy element, dostaje od nas id, aria-describedby,
 *  aria-invalid i aria-required (własne propsy kontrolki mają pierwszeństwo). */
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

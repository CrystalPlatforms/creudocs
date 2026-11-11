import { forwardRef, useEffect, useRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import './Checkbox.css';

export type CheckboxSize = 'sm' | 'md';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Rozmiar. Domyślnie "md". */
  size?: CheckboxSize;
  /** Stan nieokreślony — pozioma kreska zamiast ptaszka (np. "zaznacz część"). */
  indeterminate?: boolean;
  /** Wywoływane po zmianie stanu (obok natywnego onChange). */
  onCheckedChange?: (checked: boolean) => void;
  /** Etykieta obok kwadracika. */
  children?: ReactNode;
}

const sizeClass: Record<CheckboxSize, string> = {
  sm: 'creu-checkbox--sm',
  md: 'creu-checkbox--md',
};

/** Checkbox — natywny input schowany pod kafelkiem, więc klikanie,
 *  klawiatura i formularze działają jak w przeglądarce, a wygląd jest z Creu. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { size = 'md', indeterminate, onCheckedChange, disabled, className, children, ...rest },
  ref,
) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate === true;
  }, [indeterminate]);

  const setRefs = (node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  const classes = ['creu-checkbox', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <label className={classes.join(' ')} data-disabled={disabled || undefined}>
      <input
        ref={setRefs}
        type="checkbox"
        className="creu-checkbox__input"
        disabled={disabled}
        onChange={(event) => onCheckedChange?.(event.target.checked)}
        {...rest}
      />
      <span className="creu-checkbox__box" aria-hidden="true" data-indeterminate={indeterminate || undefined}>
        <span className="creu-checkbox__mark" />
      </span>
      {children != null && children !== false ? (
        <span className="creu-checkbox__text">{children}</span>
      ) : null}
    </label>
  );
});

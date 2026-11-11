import { forwardRef, useState } from 'react';
import type { InputHTMLAttributes } from 'react';
import { Input } from './Input';
import type { InputSize } from './Input';
import { InputGroup } from './InputGroup';
import { IconMinus, IconPlus } from './icons';
import './NumberField.css';

export interface NumberFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onChange'> {
  /** Wartość — tryb kontrolowany. `null` oznacza puste pole. */
  value?: number | null;
  /** Wartość początkowa — tryb niekontrolowany. */
  defaultValue?: number | null;
  /** Wywoływane po każdej zmianie wartości (wpisanie lub przycisk ±). */
  onValueChange?: (value: number | null) => void;
  /** Najmniejsza wartość — blokuje przycisk −. */
  min?: number;
  /** Największa wartość — blokuje przycisk +. */
  max?: number;
  /** Krok zmiany przycisków ±. Domyślnie 1. */
  step?: number;
  /** Rozmiar. Domyślnie "md". */
  size?: InputSize;
  /** Stan błędu. */
  invalid?: boolean;
  /** Ukrywa przyciski ± . */
  hideSteppers?: boolean;
}

/** Liczbowe pole tekstowe z przyciskami ±. Wpis z klawiatury zostaje tak,
 *  jak go napisano (można skończyć na "1."), a parsowana liczba leci
 *  do onValueChange; glify ± są rysowane CSS-em — zero zależności od ikon. */
export const NumberField = forwardRef<HTMLInputElement, NumberFieldProps>(function NumberField(
  {
    value,
    defaultValue = null,
    onValueChange,
    min,
    max,
    step = 1,
    size = 'md',
    invalid,
    hideSteppers,
    disabled,
    placeholder,
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState<number | null>(defaultValue);
  const [text, setText] = useState(() => (defaultValue != null ? String(defaultValue) : ''));

  const controlled = value !== undefined;
  const current = controlled ? value : internalValue;

  const classes = ['creu-number-field'];
  if (className) classes.push(className);

  const commit = (next: number | null, nextText?: string) => {
    if (!controlled) {
      setInternalValue(next);
      if (nextText !== undefined) setText(nextText);
    }
    onValueChange?.(next);
  };

  const parse = (raw: string) => {
    const trimmed = raw.trim();
    if (trimmed === '') return null;
    const parsed = Number(trimmed);
    return Number.isNaN(parsed) ? null : parsed;
  };

  const clamp = (next: number) => {
    let result = next;
    if (min != null) result = Math.max(min, result);
    if (max != null) result = Math.min(max, result);
    // Krok może mieć ułamki (0.1) — zaokrąglamy do jego precyzji,
    // żeby 0.1 + 0.2 nie dało 0.30000000000000004.
    const decimals = (String(step).split('.')[1] ?? '').length;
    return Number(result.toFixed(decimals));
  };

  const stepBy = (direction: 1 | -1) => {
    const base = current ?? 0;
    commit(clamp(base + direction * step), String(clamp(base + direction * step)));
  };

  const canStepDown = min == null || current == null || current > min + Number.EPSILON;
  const canStepUp = max == null || current == null || current < max - Number.EPSILON;

  return (
    <InputGroup size={size} invalid={invalid} className={classes.join(' ')}>
      <Input
        ref={ref}
        type="number"
        inputMode="decimal"
        value={controlled ? (value ?? '') : text}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onChange={(event) => {
          commit(parse(event.target.value), event.target.value);
        }}
        {...rest}
      />
      {hideSteppers ? null : (
        <>
          <button
            type="button"
            className="creu-input-group__action"
            aria-label="Decrease value"
            disabled={disabled || !canStepDown}
            onClick={() => stepBy(-1)}
          >
            <IconMinus size={12} />
          </button>
          <button
            type="button"
            className="creu-input-group__action"
            aria-label="Increase value"
            disabled={disabled || !canStepUp}
            onClick={() => stepBy(1)}
          >
            <IconPlus size={12} />
          </button>
        </>
      )}
    </InputGroup>
  );
});

import { forwardRef, useState } from 'react';
import type { HTMLAttributes } from 'react';
import { InputGroup } from './InputGroup';
import type { InputSize } from './Input';
import { IconClock, IconX } from './icons';
import './TimePicker.css';

export interface TimePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Godzina "HH:MM" — tryb kontrolowany. `null` = puste. */
  value?: string | null;
  /** Godzina początkowa — tryb niekontrolowany. */
  defaultValue?: string | null;
  /** Wywoływane po zmianie godziny. */
  onValueChange?: (time: string | null) => void;
  /** Tekst, gdy nic nie wybrano. */
  placeholder?: string;
  /** Rozmiar. Domyślnie "md". */
  size?: InputSize;
  /** Stan błędu. */
  invalid?: boolean;
  /** Wyłącza pole. */
  disabled?: boolean;
  /** Pokazuje przycisk czyszczenia przy ustawionej godzinie. */
  clearable?: boolean;
  /** Etykieta dla czytników ekranu. */
  'aria-label'?: string;
}

const crossIcon = <IconX size={12} />;

/** Time Picker — pole godziny (natywny input type=time w stroju Creu)
 *  z tarczą zegara (ikona w stylu Tabler) z przodu. */
export const TimePicker = forwardRef<HTMLDivElement, TimePickerProps>(function TimePicker(
  {
    value,
    defaultValue = null,
    onValueChange,
    placeholder = '--:--',
    size = 'md',
    invalid,
    disabled,
    clearable,
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue);
  const current = value !== undefined ? value : internalValue;

  const commit = (next: string | null) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  const classes = ['creu-time-picker'];
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} data-invalid={invalid || undefined} {...rest}>
      <InputGroup size={size}>
        <span className="creu-time-picker__icon-slot" aria-hidden="true"><IconClock size={16} /></span>
        <input
          type="time"
          className="creu-time-picker__control"
          value={current ?? ''}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={rest['aria-label']}
          onChange={(event) => commit(event.target.value === '' ? null : event.target.value)}
        />
        {clearable && current && !disabled ? (
          <span
            role="button"
            tabIndex={-1}
            className="creu-input-group__action"
            aria-label="Clear time"
            onClick={() => commit(null)}
            onKeyDown={(event) => event.preventDefault()}
          >
            {crossIcon}
          </span>
        ) : null}
      </InputGroup>
    </div>
  );
});

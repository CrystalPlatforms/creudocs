// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useState } from 'react';
import type { HTMLAttributes } from 'react';
import { InputGroup } from './InputGroup';
import type { InputSize } from './Input';
import { IconClock, IconX } from './icons';
import './TimePicker.css';

export interface TimePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Time "HH:MM" — controlled. `null` = empty. */
  value?: string | null;
  /** Initial time — uncontrolled mode. */
  defaultValue?: string | null;
  /** Called when the time changes. */
  onValueChange?: (time: string | null) => void;
  /** Text shown when nothing is selected. */
  placeholder?: string;
  /** Size. Defaults to "md". */
  size?: InputSize;
  /** Error state. */
  invalid?: boolean;
  /** Disables the field. */
  disabled?: boolean;
  /** Shows a clear button when a time is set. */
  clearable?: boolean;
  /** Label for screen readers. */
  'aria-label'?: string;
}

const crossIcon = <IconX size={12} />;

/** Time Picker — time field (native input type=time in Creu styling)
 *  with a clock face (Tabler-style icon) in front. */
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

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { InputGroup } from './InputGroup';
import type { InputSize } from './Input';
import { Input } from './Input';
import { Calendar } from './Calendar';
import { IconCalendar, IconChevronDown, IconX } from './icons';
import './DatePicker.css';

export interface DatePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Selected date — controlled mode. `null` = empty. */
  value?: globalThis.Date | null;
  /** Initial date — uncontrolled mode. */
  defaultValue?: globalThis.Date | null;
  /** Called after the date is picked or cleared. */
  onValueChange?: (date: globalThis.Date | null) => void;
  /** Text shown when nothing is selected. */
  placeholder?: string;
  /** Size. Defaults to "md". */
  size?: InputSize;
  /** Error state. */
  invalid?: boolean;
  /** Disables the field. */
  disabled?: boolean;
  /** Shows a clear button once a date is selected. */
  clearable?: boolean;
  /** Label for screen readers. */
  'aria-label'?: string;
}

const crossIcon = <IconX size={12} />;

const chevronIcon = <IconChevronDown size={14} className="creu-date-picker__chevron" />;

export const formatDate = (date: globalThis.Date | null | undefined) =>
  date
    ? date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
    : '';

/** Date Picker — field with a calendar underneath (popup like DropdownMenu).
 *  Clicking the field opens the month; picking a day closes it and fills in the date. */
export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(function DatePicker(
  {
    value,
    defaultValue = null,
    onValueChange,
    placeholder = 'Pick a date',
    size = 'md',
    invalid,
    disabled,
    clearable,
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState<globalThis.Date | null>(defaultValue);
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const popupId = useId();

  const current = value !== undefined ? value : internalValue;

  const commit = useCallback((date: globalThis.Date | null) => {
    if (value === undefined) setInternalValue(date);
    onValueChange?.(date);
  }, [onValueChange, value]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, close]);

  useLayoutEffect(() => {
    if (!open) return;
    const wrapper = wrapperRef.current;
    const popup = popupRef.current;
    if (!wrapper || !popup) return;
    const rect = wrapper.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    setDropUp(spaceBelow < popup.offsetHeight + 8 && spaceAbove > spaceBelow);
  }, [open]);

  const classes = ['creu-picker'];
  if (open) classes.push('creu-picker--open');
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} data-invalid={invalid || undefined} {...rest}>
      <div ref={wrapperRef}>
        <InputGroup
          size={size}
          className="creu-date-picker__trigger"
          onClick={() => !disabled && setOpen((currentOpen) => !currentOpen)}
          onKeyDown={(event: ReactKeyboardEvent<HTMLDivElement>) => {
            if (disabled) return;
            if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              setOpen(true);
            } else if (event.key === 'Escape') {
              setOpen(false);
            } else if (event.key === 'Tab') {
              setOpen(false);
            }
          }}
        >
          <span
            role="combobox"
            tabIndex={disabled ? -1 : 0}
            aria-expanded={open}
            aria-controls={open ? popupId : undefined}
            aria-haspopup="dialog"
            aria-label={rest['aria-label']}
            className="creu-date-picker__anchor"
          />
          <Input
            size={size}
            readOnly
            value={formatDate(current)}
            placeholder={placeholder}
            disabled={disabled}
            tabIndex={-1}
            aria-hidden="true"
          />
          {clearable && current && !disabled ? (
            <span
              role="button"
              tabIndex={-1}
              className="creu-input-group__action"
              aria-label="Clear date"
              onClick={(event) => {
                event.stopPropagation();
                commit(null);
              }}
              onKeyDown={(event) => event.preventDefault()}
            >
              {crossIcon}
            </span>
          ) : null}
          <span className="creu-date-picker__icon-slot" aria-hidden="true"><IconCalendar size={16} /></span>
          {chevronIcon}
        </InputGroup>

        {open ? (
          <div
            ref={popupRef}
            id={popupId}
            role="dialog"
            aria-label={rest['aria-label'] ?? 'Choose date'}
            className={['creu-picker__popup', dropUp ? 'creu-picker__popup--top' : ''].filter(Boolean).join(' ')}
          >
            <Calendar
              value={current}
              onValueChange={(date) => {
                commit(date);
                close();
              }}
              disabled={disabled}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
});

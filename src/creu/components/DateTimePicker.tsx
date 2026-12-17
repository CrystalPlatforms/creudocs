// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useCallback, useEffect, useId, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { InputGroup } from './InputGroup';
import type { InputSize } from './Input';
import { Input } from './Input';
import { Calendar } from './Calendar';
import { formatDate } from './DatePicker';
import { isOutsideMenu, useFloatingMenu } from './floating';
import { IconCalendar, IconChevronDown, IconClock, IconX } from './icons';
import './DatePicker.css';
import './TimePicker.css';

export interface DateTimePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Date with time — controlled mode. `null` = empty. */
  value?: globalThis.Date | null;
  /** Initial value — uncontrolled mode. */
  defaultValue?: globalThis.Date | null;
  /** Called on every date or time change. */
  onValueChange?: (value: globalThis.Date | null) => void;
  /** Text shown when nothing is selected. */
  placeholder?: string;
  /** Size. Defaults to "md". */
  size?: InputSize;
  /** Error state. */
  invalid?: boolean;
  /** Disables the field. */
  disabled?: boolean;
  /** Shows a clear button. */
  clearable?: boolean;
  /** Label for screen readers. */
  'aria-label'?: string;
}

const crossIcon = <IconX size={12} />;

const chevronIcon = <IconChevronDown size={14} className="creu-date-picker__chevron" />;

const pad = (n: number) => String(n).padStart(2, '0');

/** Date Time Picker — popup with a Calendar and a time field at the bottom.
 *  Picking a date keeps the set time; entering a time keeps the
 *  date (falls back to today when none is set). */
export const DateTimePicker = forwardRef<HTMLDivElement, DateTimePickerProps>(function DateTimePicker(
  {
    value,
    defaultValue = null,
    onValueChange,
    placeholder = 'Pick date and time',
    size = 'md',
    invalid,
    disabled,
    clearable,
    className,
    ...rest
  },
  ref,
) {
  const [internal, setInternal] = useState(() => ({
    date: defaultValue,
    time: defaultValue ? `${pad(defaultValue.getHours())}:${pad(defaultValue.getMinutes())}` : '',
  }));
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const popupId = useId();
  // The popup renders at <body> as position: fixed — it escapes clipping inside
  // modals and floats over the dialog (position comes from the field's rect).
  const { style: popupStyle, dropUp } = useFloatingMenu(open, wrapperRef, popupRef, { minWidthExtra: 0 });

  const controlled = value !== undefined;
  const date = controlled ? value : internal.date;
  const time = controlled
    ? (value ? `${pad(value.getHours())}:${pad(value.getMinutes())}` : '')
    : internal.time;

  const commit = useCallback((nextDate: globalThis.Date | null, nextTime: string) => {
    const combined = buildDateTime(nextDate, nextTime);
    if (!controlled) setInternal({ date: nextDate ?? combined, time: nextTime });
    onValueChange?.(combined);
  }, [controlled, onValueChange]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (isOutsideMenu(event, wrapperRef, popupRef)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, close]);

  const classes = ['creu-picker'];
  if (open) classes.push('creu-picker--open');
  if (className) classes.push(className);

  const triggerText = date || time
    ? [formatDate(date), time].filter(Boolean).join(', ')
    : '';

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
              // The popup closes; the dialog behind it stays open.
              if (open) {
                event.preventDefault();
                event.stopPropagation();
              }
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
            value={triggerText}
            placeholder={placeholder}
            disabled={disabled}
            tabIndex={-1}
            aria-hidden="true"
          />
          {clearable && (date || time) && !disabled ? (
            <span
              role="button"
              tabIndex={-1}
              className="creu-input-group__action"
              aria-label="Clear date and time"
              onClick={(event) => {
                event.stopPropagation();
                commit(null, '');
              }}
              onKeyDown={(event) => event.preventDefault()}
            >
              {crossIcon}
            </span>
          ) : null}
          <span className="creu-date-picker__icon-slot" aria-hidden="true"><IconCalendar size={16} /></span>
          {chevronIcon}
        </InputGroup>

        {open ? createPortal(
          <div
            ref={popupRef}
            id={popupId}
            role="dialog"
            aria-label={rest['aria-label'] ?? 'Choose date and time'}
            className={[
              'creu-picker__popup',
              'creu-picker__popup--floating',
              dropUp ? 'creu-picker__popup--top' : '',
            ].filter(Boolean).join(' ')}
            style={popupStyle ? { left: popupStyle.left, top: popupStyle.top } : undefined}
          >
            <Calendar
              value={date}
              onValueChange={(nextDate) => commit(nextDate, time)}
              disabled={disabled}
            />
            <div className="creu-date-time__divider" aria-hidden="true" />
            <div className="creu-date-time__time-row">
              <span className="creu-date-time__time-icon" aria-hidden="true"><IconClock size={16} /></span>
              <input
                type="time"
                className="creu-time-picker__control"
                value={time}
                disabled={disabled}
                aria-label="Time"
                onChange={(event) => commit(date, event.target.value)}
              />
            </div>
          </div>,
          document.body,
        ) : null}
      </div>
    </div>
  );
});

function buildDateTime(date: globalThis.Date | null, time: string): globalThis.Date | null {
  if (date == null && time === '') return null;
  const base = date ?? new Date();
  const [hours = 0, minutes = 0] = time === '' ? [] : time.split(':').map(Number);
  return new Date(base.getFullYear(), base.getMonth(), base.getDate(), hours, minutes);
}

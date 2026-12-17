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
import { IconCalendar, IconChevronDown, IconX } from './icons';
import './DatePicker.css';

export type DateRange = [globalThis.Date | null, globalThis.Date | null];

export interface DateRangePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Range — controlled mode. `[start, end]`, `null` = not picked yet. */
  value?: DateRange;
  /** Initial range — uncontrolled mode. */
  defaultValue?: DateRange;
  /** Called on every calendar click (first click = start). */
  onValueChange?: (range: DateRange) => void;
  /** Text shown when nothing is selected. */
  placeholder?: string;
  /** Size. Defaults to "md". */
  size?: InputSize;
  /** Error state. */
  invalid?: boolean;
  /** Disables the field. */
  disabled?: boolean;
  /** Shows a clear button once the full range is picked. */
  clearable?: boolean;
  /** Label for screen readers. */
  'aria-label'?: string;
}

const crossIcon = <IconX size={12} />;

const chevronIcon = <IconChevronDown size={14} className="creu-date-picker__chevron" />;

/** Compact range format — the year only on the end date (and on the start
 *  date when the years differ), so both dates fit in the field. */
const formatRange = (start: globalThis.Date | null, end: globalThis.Date | null) => {
  if (!start || !end) return '';
  const sameYear = start.getFullYear() === end.getFullYear();
  const from = sameYear
    ? start.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
    : formatDate(start);
  const to = formatDate(end);
  return `${from} – ${to}`;
};

const sameDay = (a: globalThis.Date | null, b: globalThis.Date) =>
  a != null
    && a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();

const before = (a: globalThis.Date, b: globalThis.Date) =>
  new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime()
    < new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime();

/** Date Range Picker — the first click sets the start, the second the end
 *  (a click before the start swaps the two). The middle of the range glows
 *  soft green, the endpoints full accent. */
export const DateRangePicker = forwardRef<HTMLDivElement, DateRangePickerProps>(function DateRangePicker(
  {
    value,
    defaultValue = [null, null],
    onValueChange,
    placeholder = 'Pick a range',
    size = 'md',
    invalid,
    disabled,
    clearable,
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState<DateRange>(defaultValue);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const popupId = useId();
  // The popup renders at <body> as position: fixed — it escapes clipping inside
  // modals and floats over the dialog (position comes from the field's rect).
  const { style: popupStyle, dropUp } = useFloatingMenu(open, wrapperRef, popupRef, { minWidthExtra: 0 });

  const current = value !== undefined ? value : internalValue;
  const [start, end] = current;

  const commit = useCallback((range: DateRange) => {
    if (value === undefined) setInternalValue(range);
    onValueChange?.(range);
  }, [onValueChange, value]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (isOutsideMenu(event, wrapperRef, popupRef)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, close]);

  const handleDaySelect = (day: globalThis.Date) => {
    if (start == null || end != null) {
      commit([day, null]);
      return;
    }
    commit(before(day, start) ? [day, start] : [start, day]);
  };

  const isDaySelected = (day: globalThis.Date) => sameDay(start, day) || sameDay(end, day);
  const isDayHighlighted = (day: globalThis.Date) =>
    start != null && end != null && before(start, day) && before(day, end);

  const triggerText = formatRange(start, end);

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
          {clearable && start && end && !disabled ? (
            <span
              role="button"
              tabIndex={-1}
              className="creu-input-group__action"
              aria-label="Clear range"
              onClick={(event) => {
                event.stopPropagation();
                commit([null, null]);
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
            aria-label={rest['aria-label'] ?? 'Choose date range'}
            className={[
              'creu-picker__popup',
              'creu-picker__popup--floating',
              dropUp ? 'creu-picker__popup--top' : '',
            ].filter(Boolean).join(' ')}
            style={popupStyle ? { left: popupStyle.left, top: popupStyle.top } : undefined}
          >
            <Calendar
              defaultMonth={start ?? undefined}
              onDaySelect={handleDaySelect}
              isDaySelected={isDaySelected}
              isDayHighlighted={isDayHighlighted}
              disabled={disabled}
            />
          </div>,
          document.body,
        ) : null}
      </div>
    </div>
  );
});

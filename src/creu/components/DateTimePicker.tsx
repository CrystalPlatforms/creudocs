import { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { InputGroup } from './InputGroup';
import type { InputSize } from './Input';
import { Input } from './Input';
import { Calendar } from './Calendar';
import { formatDate } from './DatePicker';
import { IconCalendar, IconChevronDown, IconClock, IconX } from './icons';
import './DatePicker.css';
import './TimePicker.css';

export interface DateTimePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Data z godziną — tryb kontrolowany. `null` = puste. */
  value?: globalThis.Date | null;
  /** Wartość początkowa — tryb niekontrolowany. */
  defaultValue?: globalThis.Date | null;
  /** Wywoływane po każdej zmianie daty albo godziny. */
  onValueChange?: (value: globalThis.Date | null) => void;
  /** Tekst, gdy nic nie wybrano. */
  placeholder?: string;
  /** Rozmiar. Domyślnie "md". */
  size?: InputSize;
  /** Stan błędu. */
  invalid?: boolean;
  /** Wyłącza pole. */
  disabled?: boolean;
  /** Pokazuje przycisk czyszczenia. */
  clearable?: boolean;
  /** Etykieta dla czytników ekranu. */
  'aria-label'?: string;
}

const crossIcon = <IconX size={12} />;

const chevronIcon = <IconChevronDown size={14} className="creu-date-picker__chevron" />;

const pad = (n: number) => String(n).padStart(2, '0');

/** Date Time Picker — popup z Calendarem i polem godziny na dole.
 *  Wybór daty zachowuje ustawioną godzinę, wpisanie godziny zachowuje
 *  datę (bez daty przyjmuje dziś). */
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
  const [dropUp, setDropUp] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const popupId = useId();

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

        {open ? (
          <div
            ref={popupRef}
            id={popupId}
            role="dialog"
            aria-label={rest['aria-label'] ?? 'Choose date and time'}
            className={['creu-picker__popup', dropUp ? 'creu-picker__popup--top' : ''].filter(Boolean).join(' ')}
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
          </div>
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

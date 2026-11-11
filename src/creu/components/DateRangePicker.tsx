import { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { InputGroup } from './InputGroup';
import type { InputSize } from './Input';
import { Input } from './Input';
import { Calendar } from './Calendar';
import { formatDate } from './DatePicker';
import { IconCalendar, IconChevronDown, IconX } from './icons';
import './DatePicker.css';

export type DateRange = [globalThis.Date | null, globalThis.Date | null];

export interface DateRangePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Zakres — tryb kontrolowany. `[start, end]`, `null` = nie wybrano. */
  value?: DateRange;
  /** Zakres początkowy — tryb niekontrolowany. */
  defaultValue?: DateRange;
  /** Wywoływane po każdym kliku w kalendarz (pierwszy klik = start). */
  onValueChange?: (range: DateRange) => void;
  /** Tekst, gdy nic nie wybrano. */
  placeholder?: string;
  /** Rozmiar. Domyślnie "md". */
  size?: InputSize;
  /** Stan błędu. */
  invalid?: boolean;
  /** Wyłącza pole. */
  disabled?: boolean;
  /** Pokazuje przycisk czyszczenia przy pełnym zakresie. */
  clearable?: boolean;
  /** Etykieta dla czytników ekranu. */
  'aria-label'?: string;
}

const crossIcon = <IconX size={12} />;

const chevronIcon = <IconChevronDown size={14} className="creu-date-picker__chevron" />;

/** Krótki zapis zakresu — rok tylko przy dacie końcowej (i przy starcie,
 *  gdy lata się różnią), żeby obie daty mieściły się w polu. */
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

/** Date Range Picker — klik pierwszy stawia początek, drugi koniec
 *  (klik przed początkiem zamienia je miejscami). Środek zakresu świeci
 *  miękką zielenią, końce pełnym akcentem. */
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
  const [dropUp, setDropUp] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const popupId = useId();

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

        {open ? (
          <div
            ref={popupRef}
            id={popupId}
            role="dialog"
            aria-label={rest['aria-label'] ?? 'Choose date range'}
            className={['creu-picker__popup', dropUp ? 'creu-picker__popup--top' : ''].filter(Boolean).join(' ')}
          >
            <Calendar
              defaultMonth={start ?? undefined}
              onDaySelect={handleDaySelect}
              isDaySelected={isDaySelected}
              isDayHighlighted={isDayHighlighted}
              disabled={disabled}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
});

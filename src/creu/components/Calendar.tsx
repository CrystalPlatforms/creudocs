// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useState } from 'react';
import type { HTMLAttributes } from 'react';
import { IconChevronLeft, IconChevronRight } from './icons';
import './Calendar.css';

export interface CalendarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Selected date — controlled mode. `null` = nothing selected. */
  value?: Date | null;
  /** Initial date — uncontrolled mode. */
  defaultValue?: Date | null;
  /** Called after a day is picked. */
  onValueChange?: (date: Date | null) => void;
  /** Month shown initially (defaults to the value's month or the current one). */
  defaultMonth?: Date;
  /** Takes over day clicks — for range-style compositions (Calendar then holds no selection). */
  onDaySelect?: (date: Date) => void;
  /** Overrides the default selection highlight. */
  isDaySelected?: (date: Date) => boolean;
  /** Extra highlight (e.g. the middle of a range). */
  isDayHighlighted?: (date: Date) => boolean;
  /** Disables the whole calendar. */
  disabled?: boolean;
  /** Label for screen readers. */
  'aria-label'?: string;
}

const MONTH_LABELS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] as const;
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
const WEEKDAY_LABELS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] as const;

const sameDay = (a: Date | null | undefined, b: Date) =>
  a != null
    && a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();

/** Calendar — a month grid of flat tiles with outlines:
 *  hover shows an outline, click presses in, the selected day floods with the accent,
 *  today gets a green outline. Clicking the month name opens month and year
 *  selection (the arrows then step through years). */
export function Calendar({
  value,
  defaultValue = null,
  onValueChange,
  defaultMonth,
  onDaySelect,
  isDaySelected,
  isDayHighlighted,
  disabled,
  className,
  ...rest
}: CalendarProps) {
  const [internalValue, setInternalValue] = useState<Date | null>(defaultValue);
  const [view, setView] = useState(() => {
    const base = defaultMonth ?? value ?? defaultValue ?? new Date();
    return { year: base.getFullYear(), month: base.getMonth() };
  });
  const [mode, setMode] = useState<'days' | 'months' | 'years'>('days');

  const current = value !== undefined ? value : internalValue;

  const commit = (date: Date | null) => {
    if (value === undefined) setInternalValue(date);
    onValueChange?.(date);
  };

  const shiftMonth = (delta: number) => {
    setView((v) => {
      const total = v.year * 12 + v.month + delta;
      return { year: Math.floor(total / 12), month: ((total % 12) + 12) % 12 };
    });
  };

  const shiftYear = (delta: number) => {
    setView((v) => ({ ...v, year: v.year + delta }));
  };

  const first = new Date(view.year, view.month, 1);
  const offset = (first.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  // As many rows as actually needed — no empty band at the bottom.
  const cellCount = Math.ceil((offset + daysInMonth) / 7) * 7;
  const cells: Array<Date | null> = [];
  for (let i = 0; i < cellCount; i += 1) {
    const day = i - offset + 1;
    cells.push(day >= 1 && day <= daysInMonth ? new Date(view.year, view.month, day) : null);
  }

  const yearsStart = Math.floor(view.year / 12) * 12;
  const years = Array.from({ length: 12 }, (_, i) => yearsStart + i);

  const today = new Date();
  const checkSelected = (date: Date) => (isDaySelected ? isDaySelected(date) : sameDay(current, date));

  const classes = ['creu-calendar'];
  if (className) classes.push(className);

  return (
    <div className={classes.join(' ')} data-disabled={disabled || undefined} {...rest}>
      <div className="creu-calendar__header">
        <button
          type="button"
          className="creu-calendar__nav"
          aria-label={mode === 'days' ? 'Previous month' : mode === 'months' ? 'Previous year' : 'Previous years'}
          disabled={disabled}
          onClick={() => (mode === 'days' ? shiftMonth(-1) : shiftYear(mode === 'months' ? -1 : -12))}
        >
          <IconChevronLeft size={14} />
        </button>
        {mode === 'days' ? (
          <span className="creu-calendar__title">
            <button
              type="button"
              className="creu-calendar__label creu-calendar__label--button"
              aria-label="Pick month"
              disabled={disabled}
              onClick={() => setMode('months')}
            >
              {MONTH_LABELS[view.month]}
            </button>
            <button
              type="button"
              className="creu-calendar__label creu-calendar__label--button"
              aria-label="Pick year"
              disabled={disabled}
              onClick={() => setMode('years')}
            >
              {view.year}
            </button>
          </span>
        ) : mode === 'months' ? (
          <button
            type="button"
            className="creu-calendar__label creu-calendar__label--button"
            aria-label="Pick year"
            disabled={disabled}
            onClick={() => setMode('years')}
          >
            {view.year}
          </button>
        ) : (
          <span className="creu-calendar__label" aria-live="polite">{yearsStart} – {yearsStart + 11}</span>
        )}
        <button
          type="button"
          className="creu-calendar__nav"
          aria-label={mode === 'days' ? 'Next month' : mode === 'months' ? 'Next year' : 'Next years'}
          disabled={disabled}
          onClick={() => (mode === 'days' ? shiftMonth(1) : shiftYear(mode === 'months' ? 1 : 12))}
        >
          <IconChevronRight size={14} />
        </button>
      </div>

      {mode === 'days' ? (
        <>
          <div className="creu-calendar__weekdays" aria-hidden="true">
            {WEEKDAY_LABELS.map((weekday) => (
              <span key={weekday} className="creu-calendar__weekday">{weekday}</span>
            ))}
          </div>

          <div className="creu-calendar__grid" role="grid" aria-label={rest['aria-label']}>
            {cells.map((date, index) => (
              date ? (
                <button
                  key={date.toISOString()}
                  type="button"
                  role="gridcell"
                  className={[
                    'creu-calendar__day',
                    checkSelected(date) ? 'creu-calendar__day--selected' : '',
                    !checkSelected(date) && isDayHighlighted?.(date) ? 'creu-calendar__day--highlighted' : '',
                    !checkSelected(date) && !isDayHighlighted?.(date) && sameDay(date, today) ? 'creu-calendar__day--today' : '',
                  ].filter(Boolean).join(' ')}
                  disabled={disabled}
                  onClick={() => {
                    if (onDaySelect) onDaySelect(date);
                    else commit(date);
                  }}
                >
                  {date.getDate()}
                </button>
              ) : (
                <span key={`empty-${index}`} className="creu-calendar__day creu-calendar__day--empty" />
              )
            ))}
          </div>
        </>
      ) : mode === 'months' ? (
        <div className="creu-calendar__months">
          {MONTH_SHORT.map((label, index) => (
            <button
              key={label}
              type="button"
              className={[
                'creu-calendar__day',
                index === view.month ? 'creu-calendar__day--selected' : '',
              ].filter(Boolean).join(' ')}
              disabled={disabled}
              onClick={() => {
                setView((v) => ({ ...v, month: index }));
                setMode('days');
              }}
            >
              {label}
            </button>
          ))}
        </div>
      ) : (
        <div className="creu-calendar__months creu-calendar__years">
          {years.map((year) => (
            <button
              key={year}
              type="button"
              className={[
                'creu-calendar__day',
                year === view.year ? 'creu-calendar__day--selected' : '',
              ].filter(Boolean).join(' ')}
              disabled={disabled}
              onClick={() => {
                setView((v) => ({ ...v, year }));
                setMode('days');
              }}
            >
              {year}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

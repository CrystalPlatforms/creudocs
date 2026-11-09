import { useEffect, useState } from 'react';
import type { HTMLAttributes } from 'react';
import './RelativeTime.css';

const DIVISIONS = [
  { amount: 60, unit: 'second' },
  { amount: 60, unit: 'minute' },
  { amount: 24, unit: 'hour' },
  { amount: 7, unit: 'day' },
  { amount: 4.34524, unit: 'week' },
  { amount: 12, unit: 'month' },
  { amount: Number.POSITIVE_INFINITY, unit: 'year' },
] as const;

const formatter = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' });

export interface RelativeTimeProps extends HTMLAttributes<HTMLTimeElement> {
  /** Data i czas odniesienia — obiekt Date albo to, co przyjmuje new Date(). */
  date: Date | string | number;
  /** Odświeża wyświetlaną wartość w tle (co 30 s). Domyślnie true. */
  live?: boolean;
}

function formatRelative(target: Date, now: Date): string {
  if (Number.isNaN(target.getTime())) return '—';
  let duration = (target.getTime() - now.getTime()) / 1000;
  for (const division of DIVISIONS) {
    if (Math.abs(duration) < division.amount) {
      return formatter.format(Math.round(duration), division.unit);
    }
    duration /= division.amount;
  }
  return formatter.format(Math.round(duration), 'year');
}

/** Czas względny — "2 minutes ago", "in 3 hours"; opcjonalnie żywy i odświeżany. */
export function RelativeTime({
  date,
  live = true,
  className,
  ...rest
}: RelativeTimeProps) {
  const target = new Date(date);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!live) return undefined;
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, [live]);

  const classes = ['creu-relative-time'];
  if (className) classes.push(className);
  const valid = !Number.isNaN(target.getTime());

  return (
    <time
      className={classes.join(' ')}
      dateTime={valid ? target.toISOString() : undefined}
      title={valid ? target.toLocaleString() : undefined}
      {...rest}
    >
      {formatRelative(target, now)}
    </time>
  );
}

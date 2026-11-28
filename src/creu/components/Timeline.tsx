import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconAlertTriangle, IconCheck } from './icons';
import './Timeline.css';

/** Stan zdarzenia; każdy ma inny glif, więc znaczenie nie zależy od samego koloru. */
export type TimelineStatus = 'done' | 'current' | 'pending' | 'error';
export type TimelineOrientation = 'vertical' | 'horizontal';
export type TimelineSize = 'sm' | 'md' | 'lg';

const statusLabel: Record<TimelineStatus, string> = {
  done: 'Done',
  current: 'Current',
  pending: 'Pending',
  error: 'Error',
};

export interface TimelineProps extends Omit<HTMLAttributes<HTMLOListElement>, 'type'> {
  /** Kierunek. Domyślnie "vertical". */
  orientation?: TimelineOrientation;
  /** Rozmiar. Domyślnie "md". */
  size?: TimelineSize;
  /** Zdarzenia — TimelineItem. */
  children?: ReactNode;
}

/** Timeline — uporządkowana lista zdarzeń (<ol>) ze znacznikami stanu i łącznikami. */
export const Timeline = forwardRef<HTMLOListElement, TimelineProps>(function Timeline(
  { orientation = 'vertical', size = 'md', className, children, ...rest },
  ref,
) {
  const classes = ['creu-timeline', `creu-timeline--${orientation}`, `creu-timeline--${size}`];
  if (className) classes.push(className);

  return (
    <ol ref={ref} role="list" className={classes.join(' ')} {...rest}>
      {children}
    </ol>
  );
});

export interface TimelineItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'title'> {
  /** Stan zdarzenia — dobiera znacznik i kolor łącznika. */
  status?: TimelineStatus;
  /** Własna ikona znacznika, np. avatar albo ikona z zestawu aplikacji. */
  icon?: ReactNode;
  /** Dostępna nazwa znacznika. Domyślnie nazwa stanu ("Done", "Current"…). */
  iconLabel?: string;
  /** Tytuł zdarzenia. */
  title: ReactNode;
  /** Opis pod tytułem. */
  description?: ReactNode;
  /** Dopisek przy tytule, np. czas albo autor. */
  meta?: ReactNode;
  /** Dodatkowa treść pod opisem. */
  children?: ReactNode;
}

/** Zdarzenie timeline — znacznik, łącznik do następnego zdarzenia, tytuł, opis, meta. */
export const TimelineItem = forwardRef<HTMLLIElement, TimelineItemProps>(function TimelineItem(
  { status = 'pending', icon, iconLabel, title, description, meta, className, children, ...rest },
  ref,
) {
  const classes = ['creu-timeline__item', `creu-timeline__item--${status}`];
  if (className) classes.push(className);

  return (
    <li ref={ref} className={classes.join(' ')} {...rest}>
      <span className="creu-timeline__marker" role="img" aria-label={iconLabel ?? statusLabel[status]}>
        {icon ?? (status === 'done' ? <IconCheck /> : status === 'error' ? <IconAlertTriangle /> : null)}
      </span>
      <span className="creu-timeline__connector" aria-hidden="true" />
      <div className="creu-timeline__content">
        <div className="creu-timeline__head">
          <span className="creu-timeline__title">{title}</span>
          {meta != null ? <span className="creu-timeline__meta">{meta}</span> : null}
        </div>
        {description != null ? <div className="creu-timeline__description">{description}</div> : null}
        {children != null ? <div className="creu-timeline__extra">{children}</div> : null}
      </div>
    </li>
  );
});

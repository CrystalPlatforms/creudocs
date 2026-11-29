// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconAlertTriangle, IconCheck } from './icons';
import './Timeline.css';

/** Event status; each has a distinct glyph, so meaning never rests on color alone. */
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
  /** Direction. Defaults to "vertical". */
  orientation?: TimelineOrientation;
  /** Size. Defaults to "md". */
  size?: TimelineSize;
  /** Events — TimelineItem. */
  children?: ReactNode;
}

/** Timeline — an ordered list of events (<ol>) with status markers and connectors. */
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
  /** Event status — picks the marker and the connector color. */
  status?: TimelineStatus;
  /** Custom marker icon, e.g. an avatar or an icon from the app's own set. */
  icon?: ReactNode;
  /** Accessible name for the marker. Defaults to the status name ("Done", "Current"…). */
  iconLabel?: string;
  /** Event title. */
  title: ReactNode;
  /** Description below the title. */
  description?: ReactNode;
  /** Note beside the title, e.g. a time or an author. */
  meta?: ReactNode;
  /** Extra content below the description. */
  children?: ReactNode;
}

/** Timeline event — marker, connector to the next event, title, description, meta. */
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

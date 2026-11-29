// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useId } from 'react';
import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { Card } from './Card';
import type { CardVariant } from './Card';
import { HitArea } from './hitarea';
import { IconArrowDown, IconArrowUp, IconMinus } from './icons';
import { Sparkline } from './Sparkline';
import './StatCard.css';

export type StatCardSize = 'sm' | 'md' | 'lg';
export type StatCardTrend = 'up' | 'down' | 'flat';

export interface StatCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** Metric name. */
  label: ReactNode;
  /** Value — number formatting is up to the application. */
  value: ReactNode;
  /** Change next to the value, e.g. "+12.4%" or "vs last week". */
  delta?: ReactNode;
  /** Trend direction — an arrow before the delta (never color alone). */
  trend?: StatCardTrend;
  /** Node rendered before the label: an icon or an Avatar. */
  icon?: ReactNode;
  /** Sparkline values rendered below the number. */
  sparkline?: number[];
  /** Chart description for screen readers. Defaults to "<label> trend", or "Trend" when the label is not text. */
  sparklineLabel?: string;
  /** Line below the number, e.g. the comparison period or an action. */
  footer?: ReactNode;
  /** Size. Defaults to "md". */
  size?: StatCardSize;
  /** Card surface — as in Card. Defaults to "bordered". */
  variant?: CardVariant;
  /** URL — the whole card becomes a link. */
  href?: string;
  /** Click — the whole card becomes clickable. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Disables the clickable card. */
  disabled?: boolean;
  /** Accessible name for the clickable area. Defaults to the card label. */
  actionLabel?: string;
}

const sizeClass: Record<StatCardSize, string> = {
  sm: 'creu-stat-card--sm',
  md: 'creu-stat-card--md',
  lg: 'creu-stat-card--lg',
};

const sparklineHeight: Record<StatCardSize, number> = { sm: 28, md: 36, lg: 48 };

const trendGlyph: Record<StatCardTrend, ReactNode> = {
  up: <IconArrowUp />,
  down: <IconArrowDown />,
  flat: <IconMinus />,
};

/** Direction word for screen readers — the arrow is decorative, so the text must carry the meaning. */
const trendWord: Record<StatCardTrend, string> = {
  up: 'rising',
  down: 'falling',
  flat: 'steady',
};

/**
 * Stat Card — a metric card built on Card: label, value, change with a direction,
 * an optional Sparkline and a footer. The clickable card uses a stretched, invisible
 * button / link (like Card), so its accessible name comes from the label.
 */
export const StatCard = forwardRef<HTMLDivElement, StatCardProps>(function StatCard(
  {
    label,
    value,
    delta,
    trend,
    icon,
    sparkline,
    sparklineLabel,
    footer,
    size = 'md',
    variant = 'bordered',
    href,
    onClick,
    disabled = false,
    actionLabel,
    className,
    ...rest
  },
  ref,
) {
  const labelId = useId();
  const clickable = href != null || onClick != null;
  // A text name can safely become a label; JSX content cannot.
  const areaLabel = actionLabel ?? (typeof label === 'string' ? label : 'Open');
  const chartLabel = sparklineLabel ?? (typeof label === 'string' ? `${label} trend` : 'Trend');

  // The hit area should be named by this card's label (not the CardHeader title), so Card
  // gets no href / onClick — StatCard adds the "clickable" class (hover, pressed, cursor) here.
  const classes = ['creu-stat-card', sizeClass[size]];
  if (clickable) classes.push('creu-card--clickable', 'creu-card--hoverable');
  if (clickable && disabled) classes.push('creu-card--disabled');
  if (className) classes.push(className);

  return (
    <Card ref={ref} variant={variant} padding={size} className={classes.join(' ')} {...rest}>
      {clickable ? (
        <HitArea
          href={href}
          onClick={onClick}
          disabled={disabled}
          labelledBy={actionLabel ? undefined : labelId}
          label={areaLabel}
        />
      ) : null}
      <div className="creu-stat-card__body">
        <div className="creu-stat-card__head">
          {icon != null ? <span className="creu-stat-card__icon">{icon}</span> : null}
          <span id={labelId} className="creu-stat-card__label">
            {label}
          </span>
        </div>
        <div className="creu-stat-card__row">
          <span className="creu-stat-card__value">{value}</span>
          {trend != null || delta != null ? (
            <span
              className={[
                'creu-stat-card__delta',
                trend ? `creu-stat-card__delta--${trend}` : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {trend ? (
                <>
                  <span className="creu-stat-card__arrow" aria-hidden="true">
                    {trendGlyph[trend]}
                  </span>
                  <span className="creu-stat-card__sr">{trendWord[trend]}</span>
                </>
              ) : null}
              {delta}
            </span>
          ) : null}
        </div>
        {sparkline ? (
          <div className="creu-stat-card__sparkline">
            <Sparkline values={sparkline} height={sparklineHeight[size]} aria-label={chartLabel} />
          </div>
        ) : null}
      </div>
      {footer != null ? <div className="creu-stat-card__footer">{footer}</div> : null}
    </Card>
  );
});

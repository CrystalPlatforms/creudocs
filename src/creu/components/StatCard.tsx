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
  /** Nazwa miernika. */
  label: ReactNode;
  /** Wartość — formatowanie liczb należy do aplikacji. */
  value: ReactNode;
  /** Zmiana obok wartości, np. "+12,4%" albo "vs last week". */
  delta?: ReactNode;
  /** Kierunek trendu — strzałka przed deltą (nigdy tylko kolor). */
  trend?: StatCardTrend;
  /** Element przed etykietą: ikona albo Avatar. */
  icon?: ReactNode;
  /** Wartości wykresu Sparkline pod liczbą. */
  sparkline?: number[];
  /** Opis wykresu dla czytników ekranu. Domyślnie "<etykieta> trend", a gdy etykieta nie jest tekstem — "Trend". */
  sparklineLabel?: string;
  /** Linia pod liczbą, np. okres porównania albo akcja. */
  footer?: ReactNode;
  /** Rozmiar. Domyślnie "md". */
  size?: StatCardSize;
  /** Powierzchnia karty — jak w Card. Domyślnie "bordered". */
  variant?: CardVariant;
  /** Adres — cała karta staje się linkiem. */
  href?: string;
  /** Klik — cała karta staje się klikalna. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Wyłącza klikalną kartę. */
  disabled?: boolean;
  /** Dostępna nazwa klikalnego obszaru. Domyślnie etykieta karty. */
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

/** Słowo kierunku dla czytników ekranu — strzałka jest dekoracyjna, więc tekst musi nieść znaczenie. */
const trendWord: Record<StatCardTrend, string> = {
  up: 'rising',
  down: 'falling',
  flat: 'steady',
};

/**
 * Stat Card — karta miernika na bazie Card: etykieta, wartość, zmiana z kierunkiem,
 * opcjonalny Sparkline i stopka. Klikalna karta używa rozciągniętego, niewidocznego
 * przycisku / linku (jak Card), więc nazwa pochodzi z etykiety.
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
  // Z nazwy tekstowej da się bezpiecznie zrobić etykietę; z elementu React nie.
  const areaLabel = actionLabel ?? (typeof label === 'string' ? label : 'Open');
  const chartLabel = sparklineLabel ?? (typeof label === 'string' ? `${label} trend` : 'Trend');

  // Obszar kliknięcia ma być nazwany etykietą tej karty (nie tytułem z CardHeader), więc Card
  // nie dostaje href / onClick — klasę „klikalna” (hover, wciśnięcie, kursor) dokłada tu StatCard.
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

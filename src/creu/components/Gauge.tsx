// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './Gauge.css';

export interface GaugeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
  /** Value from 0 to max. */
  value: number;
  /** Maximum. Defaults to 100. */
  max?: number;
  /** Gauge width. Defaults to "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Caption below the value. */
  label?: ReactNode;
  /** Accessible name for screen readers. Defaults to "Meter". */
  'aria-label'?: string;
}

/** Gauge / Meter — semicircular level indicator with the value in the middle. */
export const Gauge = function Gauge({
  value,
  max = 100,
  size = 'md',
  label,
  'aria-label': ariaLabel = 'Meter',
  className,
  ...rest
}: GaugeProps) {
  const valueId = useId();
  const clamped = Math.min(Math.max(value, 0), max);
  // pathLength=100 — the offset is a percentage of the arc, no PI math in JS.
  const offset = 100 - Math.round((clamped / max) * 100);

  const classes = ['creu-gauge', `creu-gauge--${size}`];
  if (className) classes.push(className);

  return (
    <div
      role="meter"
      aria-label={ariaLabel}
      aria-labelledby={label != null ? valueId : undefined}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      className={classes.join(' ')}
      {...rest}
    >
      <svg viewBox="0 0 120 66" aria-hidden className="creu-gauge__svg">
        <path
          className="creu-gauge__track"
          d="M 10 60 A 50 50 0 0 1 110 60"
          pathLength={100}
        />
        <path
          className="creu-gauge__fill"
          d="M 10 60 A 50 50 0 0 1 110 60"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset={offset}
        />
      </svg>
      <div className="creu-gauge__reading">
        <span id={valueId} className="creu-gauge__value">{clamped}</span>
        {label != null ? <span className="creu-gauge__label">{label}</span> : null}
      </div>
    </div>
  );
};

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes } from 'react';
import { ChartTable, seriesColor, useMeasuredWidth } from './chart-core';
import './Sparkline.css';

const PADDING = 3;

export interface SparklineProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onChange'> {
  /** Values in left-to-right order. */
  values: number[];
  /** Height in px. Defaults to 32. */
  height?: number;
  /** Line color — usually the series color. Defaults to the first palette color. */
  color?: string;
  /** Subtle fill under the line (~10% opacity). Defaults to false. */
  fill?: boolean;
  /** Entrance animation; disabled under prefers-reduced-motion. Defaults to true. */
  animate?: boolean;
  /** Short description for screen readers; the hidden table carries the values. */
  'aria-label': string;
}

/** Sparkline — a miniature trend line without axes; visually decorative, with alternative text. */
export function Sparkline({
  values,
  height = 32,
  color = seriesColor(0),
  fill = false,
  animate = true,
  className,
  'aria-label': ariaLabel,
  ...rest
}: SparklineProps) {
  const [containerRef, width] = useMeasuredWidth<HTMLSpanElement>();
  const plotWidth = Math.max(0, width - PADDING * 2);
  const plotHeight = height - PADDING * 2;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values.map((value, index) => ({
    x: PADDING + (plotWidth * index) / Math.max(1, values.length - 1),
    y: PADDING + plotHeight - ((value - min) / span) * plotHeight,
    value,
  }));
  const d = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ');
  const last = points[points.length - 1];

  return (
    <span
      ref={containerRef}
      className={['creu-chart-root', 'creu-sparkline', animate ? 'creu-chart--animate' : '', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <svg className="creu-chart__svg creu-sparkline__svg" width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={ariaLabel}>
        {fill && last ? <path className="creu-chart__sparkline" d={`${d} L${last.x},${height - PADDING} L${points[0].x},${height - PADDING} Z`} fill={color} fillOpacity={0.1} /> : null}
        <path className="creu-chart__sparkline" d={d} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {last ? <circle className="creu-chart__sparkline" cx={last.x} cy={last.y} r={3} fill={color} /> : null}
      </svg>
      <ChartTable caption={ariaLabel} categories={values.map((_, index) => `Point ${index + 1}`)} series={[{ key: 'value', label: 'Value' }]} values={[values]} />
    </span>
  );
}


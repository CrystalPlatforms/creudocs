import { useMemo, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { ChartLegend, ChartTable, ChartTooltip, formatValue, seriesColor, toLabel, toNumber, useMeasuredWidth } from './chart-core';
import type { ChartRow } from './chart-core';
import './DonutChart.css';

/** Odstęp w kolorze powierzchni między wycinkami, w px. */
const SURFACE_GAP = 2;

const polar = (cx: number, cy: number, r: number, angle: number): [number, number] => [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];

/** Pierścień (wycinek donuta) między promieniami, od kąta a0 do a1 (radiany). */
function ringSegment(cx: number, cy: number, outer: number, inner: number, a0: number, a1: number): string {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [x0, y0] = polar(cx, cy, outer, a0);
  const [x1, y1] = polar(cx, cy, outer, a1);
  const [x2, y2] = polar(cx, cy, inner, a1);
  const [x3, y3] = polar(cx, cy, inner, a0);
  return `M${x0},${y0} A${outer},${outer} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${inner},${inner} 0 ${large} 0 ${x3},${y3} Z`;
}

export interface DonutChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Wiersze — każdy to jeden wycinek: etykieta + wartość. Maksymalnie ~6 wycinków. */
  data: ChartRow[];
  /** Klucz wartości w wierszu. Domyślnie "value". */
  valueKey?: string;
  /** Klucz etykiety w wierszu. Domyślnie "label". */
  categoryKey?: string;
  /** Średnica w px. Domyślnie 220. */
  height?: number;
  /** Legenda z udziałami. Domyślnie true. */
  showLegend?: boolean;
  /** Podpis pod sumą w środku. Domyślnie "Total". */
  centerLabel?: ReactNode;
  /** Formatowanie wartości. */
  formatValue?: (value: number, key: string) => string;
  /** Animacja wejścia; wyłączona przy prefers-reduced-motion. Domyślnie true. */
  animate?: boolean;
  /** Krótki opis wykresu dla czytników ekranu. */
  'aria-label': string;
}

/** Donut Chart — część całości do rzutu oka (≤ 6 wycinków): tooltip, legenda z udziałami, suma w środku. */
export function DonutChart({
  data,
  valueKey = 'value',
  categoryKey = 'label',
  height = 220,
  showLegend = true,
  centerLabel = 'Total',
  formatValue: format = formatValue,
  animate = true,
  className,
  'aria-label': ariaLabel,
  ...rest
}: DonutChartProps) {
  const [containerRef, width] = useMeasuredWidth<HTMLDivElement>();
  const size = Math.max(120, Math.min(width || height, height));
  const [active, setActive] = useState<number | null>(null);

  const slices = useMemo(
    () =>
      data.map((row, index) => ({
        index,
        label: toLabel(row[categoryKey]),
        value: toNumber(row[valueKey]) ?? 0,
        color: seriesColor(index),
      })),
    [data, valueKey, categoryKey],
  );
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const share = (value: number) => (total > 0 ? `${Math.round((value / total) * 100)}%` : '0%');

  const cx = size / 2;
  const outer = size / 2 - 2;
  const inner = outer * 0.64;
  const mid = (outer + inner) / 2;
  const gap = SURFACE_GAP / mid;
  let cursor = -Math.PI / 2;
  const arcs = slices.map((slice) => {
    const sweep = total > 0 ? (slice.value / total) * Math.PI * 2 : 0;
    const a0 = cursor + (sweep > gap ? gap / 2 : 0);
    const a1 = cursor + sweep - (sweep > gap ? gap / 2 : 0);
    cursor += sweep;
    return { ...slice, a0, a1, midAngle: (a0 + a1) / 2, sweep };
  });
  const activeArc = active != null ? arcs[active] : null;
  const tooltipPoint = activeArc ? polar(cx, cx, outer, activeArc.midAngle) : [cx, cx];

  return (
    <div
      ref={containerRef}
      className={['creu-chart-root', 'creu-donut', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <svg className="creu-chart__svg creu-donut__svg" width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={ariaLabel}>
        <g className={animate ? 'creu-chart--animate' : undefined}>
          {arcs.map((arc) => (
            <path
              key={arc.index}
              className="creu-chart__slice"
              d={arc.sweep > 0 ? ringSegment(cx, cx, outer, inner, arc.a0, arc.a1) : undefined}
              fill={arc.color}
              tabIndex={0}
              role="img"
              aria-label={`${arc.label}: ${format(arc.value, valueKey)} (${share(arc.value)})`}
              data-active={active === arc.index || undefined}
              onPointerEnter={() => setActive(arc.index)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(arc.index)}
              onBlur={() => setActive(null)}
            />
          ))}
        </g>
        <text className="creu-donut__total" x={cx} y={cx - 4} textAnchor="middle" dominantBaseline="middle">
          {format(total, valueKey)}
        </text>
        <text className="creu-donut__caption" x={cx} y={cx + 16} textAnchor="middle" dominantBaseline="middle">
          {centerLabel}
        </text>
      </svg>
      {activeArc ? (
        <ChartTooltip
          x={tooltipPoint[0]}
          y={tooltipPoint[1]}
          title={activeArc.label}
          rows={[{ key: 'value', label: share(activeArc.value), value: format(activeArc.value, valueKey), color: activeArc.color }]}
        />
      ) : null}
      {showLegend ? (
        <ChartLegend
          items={arcs.map((arc) => ({ key: String(arc.index), label: `${arc.label} · ${share(arc.value)}`, color: arc.color }))}
        />
      ) : null}
      <ChartTable
        caption={ariaLabel}
        categories={arcs.map((arc) => arc.label)}
        series={[{ key: valueKey, label: 'Value' }]}
        values={[arcs.map((arc) => arc.value)]}
      />
    </div>
  );
}


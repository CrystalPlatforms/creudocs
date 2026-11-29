// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

/**
 * Internal chart kernel (not public API): width measurement, scales,
 * axis labels, tooltip, legend, and the visually hidden data table. Every Creu
 * chart is built from these blocks, so the chrome looks the same everywhere.
 */
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import './chart-core.css';

export interface ChartSeries {
  /** Key of the value in a data row. */
  key: string;
  /** Name in the legend, tooltip and table. */
  label: ReactNode;
}

/** One data row: a category plus values keyed by series. */
export type ChartRow = Record<string, unknown>;

/** Shared state for categorical charts: labels, values, series visibility from the legend, active category. */
export function useChartSeriesState(series: ChartSeries[], data: ChartRow[], categoryKey: string) {
  const categories = useMemo(() => data.map((row) => toLabel(row[categoryKey])), [data, categoryKey]);
  const values = useMemo(
    () => series.map((entry) => data.map((row) => toNumber(row[entry.key]))),
    [series, data],
  );
  const [hidden, setHidden] = useState<Record<string, boolean>>({});
  const visible = useMemo(() => {
    const result: Record<string, boolean> = {};
    for (const entry of series) result[entry.key] = !hidden[entry.key];
    return result;
  }, [series, hidden]);
  const [active, setActive] = useState<number | null>(null);
  return {
    categories,
    values,
    visible,
    active,
    setActive,
    toggleSeries: (key: string) => setHidden((current) => ({ ...current, [key]: !current[key] })),
  };
}

const SERIES_COLORS = 8;

/** Series color by fixed slot — the order never changes, so the color follows the series. */
export const seriesColor = (index: number): string => `var(--creu-chart-${(index % SERIES_COLORS) + 1})`;

/** Default value formatting: full up to 10,000, compact above (10K, 1.2M). */
export const formatValue = (value: number): string => {
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `${trimZero(value / 1_000_000)}M`;
  if (abs >= 10_000) return `${trimZero(value / 1000)}K`;
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(value);
};

const trimZero = (value: number) => value.toFixed(value % 1 === 0 ? 0 : 1);

export const toNumber = (value: unknown): number | null => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
};

export const toLabel = (value: unknown): string => (value == null ? '' : String(value));

/** Container width measured once on mount and on resize — never per frame. */
export function useMeasuredWidth<T extends HTMLElement>(): [RefObject<T | null>, number] {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const measure = () => setWidth(el.clientWidth);
    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}

/** "Nice" axis intervals: step of 1/2/5 × 10^n, start and end on multiples of the step. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  const span = hi - lo || Math.abs(hi) || 1;
  const rough = span / Math.max(1, count);
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const norm = rough / magnitude;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * magnitude;
  const start = Math.floor(lo / step) * step;
  const end = Math.ceil(hi / step) * step;
  const ticks: number[] = [];
  for (let value = start; value <= end + step / 2; value += step) ticks.push(Math.round(value * 1e9) / 1e9);
  return ticks;
}

export const linearScale = (domainMin: number, domainMax: number, rangeMin: number, rangeMax: number) => {
  const span = domainMax - domainMin || 1;
  return (value: number) => rangeMin + ((value - domainMin) / span) * (rangeMax - rangeMin);
};

export interface ChartTooltipRow {
  key: string;
  label: ReactNode;
  value: string;
  color: string;
}

/** HTML tooltip above the chart: value prominent, series name secondary, the key as a dash in the series color. */
export function ChartTooltip({
  x,
  y,
  title,
  rows,
}: {
  x: number;
  y: number;
  title: ReactNode;
  rows: ChartTooltipRow[];
}) {
  return (
    // Positioned with transform (not left/top), so moving between categories animates smoothly.
    <div
      className="creu-chart__tooltip"
      style={{ transform: `translate(${x}px, ${y}px) translate(-50%, calc(-100% - 8px))` }}
      aria-hidden="true"
    >
      {title != null ? <div className="creu-chart__tooltip-title">{title}</div> : null}
      {rows.map((row) => (
        <div key={row.key} className="creu-chart__tooltip-row">
          <span className="creu-chart__tooltip-key" style={{ background: row.color }} />
          <span className="creu-chart__tooltip-value">{row.value}</span>
          <span className="creu-chart__tooltip-label">{row.label}</span>
        </div>
      ))}
    </div>
  );
}

export interface ChartLegendItem {
  key: string;
  label: ReactNode;
  color: string;
}

/** Legend — a rect for bars and areas, a dash for lines; with onToggle it becomes a series switcher. */
export function ChartLegend({
  items,
  shape = 'rect',
  visible,
  onToggle,
}: {
  items: ChartLegendItem[];
  shape?: 'rect' | 'line';
  visible?: Record<string, boolean>;
  onToggle?: (key: string) => void;
}) {
  return (
    <ul className="creu-chart__legend" role="list" aria-label="Series">
      {items.map((item) => {
        const shown = visible ? visible[item.key] !== false : true;
        const swatch = (
          <span
            className={`creu-chart__swatch creu-chart__swatch--${shape}`}
            style={{ background: item.color, borderColor: item.color }}
            aria-hidden="true"
          />
        );
        return (
          <li key={item.key} className="creu-chart__legend-item" data-hidden={shown ? undefined : true}>
            {onToggle ? (
              <button
                type="button"
                className="creu-chart__legend-button"
                aria-pressed={shown}
                onClick={() => onToggle(item.key)}
              >
                {swatch}
                <span className="creu-chart__legend-label">{item.label}</span>
              </button>
            ) : (
              <span className="creu-chart__legend-button">
                {swatch}
                <span className="creu-chart__legend-label">{item.label}</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Text alternative: a visually hidden table of the chart data, available to screen readers. */
export function ChartTable({
  caption,
  categories,
  series,
  values,
}: {
  caption: string;
  categories: string[];
  series: ChartSeries[];
  /** values[series][category] */
  values: (number | null)[][];
}) {
  return (
    // Visual hiding sits on the div: <table> on its own grows to its content and ignores overflow and clip-path.
    <div className="creu-chart__sr">
    <table className="creu-chart__table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Category</th>
          {series.map((entry) => (
            <th key={entry.key} scope="col">
              {entry.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {categories.map((category, categoryIndex) => (
          <tr key={categoryIndex}>
            <th scope="row">{category}</th>
            {series.map((entry, seriesIndex) => {
              const value = values[seriesIndex]?.[categoryIndex];
              return <td key={entry.key}>{value == null ? '—' : formatValue(value)}</td>;
            })}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

export interface ChartFrameProps {
  ariaLabel: string;
  animate: boolean;
  className?: string;
  width: number;
  height: number;
  children: ReactNode;
}

/** Shared root: a positioned container (tooltip), the SVG with role="img" and a name, interactive elements inside. */
export function ChartFrame({ ariaLabel, animate, className, width, height, children }: ChartFrameProps) {
  return (
    <div
      className={['creu-chart', animate ? 'creu-chart--animate' : '', className ?? ''].filter(Boolean).join(' ')}
    >
      <svg
        className="creu-chart__svg"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={ariaLabel}
      >
        {children}
      </svg>
    </div>
  );
}

/** Margins for cartesian charts; the right side leaves room for series end labels. */
export const CARTESIAN_MARGIN = { top: 12, right: 64, bottom: 28, left: 44 };
const END_LABEL_MIN_GAP = 14;

export interface CartesianPoint {
  x: number;
  y: number;
  value: number;
}

/** Line / area chart geometry: a Y scale with nice ticks, category band centers, series points. */
export function cartesianGeometry(
  width: number,
  height: number,
  categories: string[],
  values: (number | null)[][],
  visibleIndexes: number[],
  zeroBaseline: boolean,
) {
  const plotWidth = Math.max(0, width - CARTESIAN_MARGIN.left - CARTESIAN_MARGIN.right);
  const plotHeight = height - CARTESIAN_MARGIN.top - CARTESIAN_MARGIN.bottom;
  const band = plotWidth / Math.max(1, categories.length);
  const centers = categories.map((_, index) => CARTESIAN_MARGIN.left + band * index + band / 2);

  let min = Infinity;
  let max = -Infinity;
  for (const seriesIndex of visibleIndexes) {
    for (const value of values[seriesIndex]) {
      if (value == null) continue;
      min = Math.min(min, value);
      max = Math.max(max, value);
    }
  }
  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    min = 0;
    max = 1;
  }
  if (zeroBaseline) {
    min = Math.min(0, min);
    max = Math.max(0, max);
  }
  const ticks = niceTicks(min, max, 4);
  const y = linearScale(ticks[0], ticks[ticks.length - 1], plotHeight, 0);

  const lines = visibleIndexes.map((seriesIndex) => ({
    seriesIndex,
    points: categories
      .map((_, categoryIndex) => {
        const value = values[seriesIndex][categoryIndex];
        return value == null ? null : { x: centers[categoryIndex], y: y(value), value };
      })
      .filter((point): point is CartesianPoint => point != null),
  }));

  return { plotWidth, plotHeight, band, centers, ticks, y, lines };
}

/** End labels: at most 4 series, skipped when they converge (gap < 14 px) — the legend and tooltip cover those. */
export function endLabels(
  lines: { seriesIndex: number; points: CartesianPoint[] }[],
  format: (value: number, key: string) => string,
  series: ChartSeries[],
): { seriesIndex: number; x: number; y: number; text: string }[] {
  if (lines.length === 0 || lines.length > 4) return [];
  const candidates = lines
    .map((line) => {
      const last = line.points[line.points.length - 1];
      return last ? { seriesIndex: line.seriesIndex, x: last.x, y: last.y, text: format(last.value, series[line.seriesIndex].key) } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry != null)
    .sort((a, b) => a.y - b.y);
  const kept: typeof candidates = [];
  for (const candidate of candidates) {
    if (kept.length === 0 || candidate.y - kept[kept.length - 1].y >= END_LABEL_MIN_GAP) kept.push(candidate);
  }
  return kept.map((entry) => ({ ...entry, x: entry.x + 10 }));
}

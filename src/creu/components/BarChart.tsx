import { useMemo } from 'react';
import type { HTMLAttributes } from 'react';
import {
  ChartFrame,
  ChartLegend,
  ChartTable,
  ChartTooltip,
  formatValue,
  linearScale,
  niceTicks,
  seriesColor,
  useChartSeriesState,
  useMeasuredWidth,
} from './chart-core';
import type { ChartRow, ChartSeries } from './chart-core';

/** Najgrubszy słupek — reszta pasma zostaje powietrzem (specyfikacja dataviz). */
const MAX_BAR_WIDTH = 24;
/** Odstęp w kolorze powierzchni między sąsiednimi słupkami i segmentami stosu. */
const SURFACE_GAP = 2;
const MARGIN = { top: 12, right: 12, bottom: 28, left: 44 };
const CORNER = 4;

export interface BarChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Wiersze: etykieta kategorii + wartości po kluczach serii. */
  data: ChartRow[];
  /** Serie w stałej kolejności — pierwsza dostaje pierwszy kolor palety. */
  series: ChartSeries[];
  /** Klucz etykiety kategorii w wierszu. Domyślnie "label". */
  categoryKey?: string;
  /** Wysokość wykresu w px. Domyślnie 240. */
  height?: number;
  /** Skumulowane słupki zamiast grup obok siebie. Domyślnie false. */
  stacked?: boolean;
  /** Legenda; domyślnie widoczna przy dwóch i więcej seriach. */
  showLegend?: boolean;
  /** Formatowanie wartości w tooltipie i etykietach. */
  formatValue?: (value: number, key: string) => string;
  /** Animacja wejścia; wyłączona przy prefers-reduced-motion. Domyślnie true. */
  animate?: boolean;
  /** Krótki opis wykresu dla czytników ekranu. */
  'aria-label': string;
}

/** Prostokąt z zaokrąglonymi górnymi rogami (koniec danych) i kwadratowym baseline'em. */
function topRoundedRect(x: number, y: number, width: number, height: number, radius: number): string {
  const r = Math.min(radius, width / 2, height / 2);
  return `M${x},${y + height} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + width - r},${y} Q${x + width},${y} ${x + width},${y + r} L${x + width},${y + height} Z`;
}

/** Bar Chart — słupki kolumnowe; grupy obok siebie albo stos; tooltip i legenda z rdzenia. */
export function BarChart({
  data,
  series,
  categoryKey = 'label',
  height = 240,
  stacked = false,
  showLegend,
  formatValue: format = formatValue,
  animate = true,
  className,
  'aria-label': ariaLabel,
  ...rest
}: BarChartProps) {
  const [containerRef, width] = useMeasuredWidth<HTMLDivElement>();
  const { categories, values, visible, active, setActive, toggleSeries } = useChartSeriesState(series, data, categoryKey);
  const fmt = (value: number | null, key: string) => (value == null ? '—' : format(value, key));

  const visibleIndexes = useMemo(
    () => series.map((entry, index) => (visible[entry.key] ? index : -1)).filter((index) => index >= 0),
    [series, visible],
  );

  const geometry = useMemo(() => {
    const plotWidth = Math.max(0, width - MARGIN.left - MARGIN.right);
    const plotHeight = height - MARGIN.top - MARGIN.bottom;
    const count = Math.max(1, categories.length);
    const band = plotWidth / count;

    let max = 0;
    let min = 0;
    categories.forEach((_, categoryIndex) => {
      let stack = 0;
      for (const seriesIndex of visibleIndexes) {
        const value = values[seriesIndex][categoryIndex];
        if (value == null) continue;
        if (stacked) stack += value;
        else {
          max = Math.max(max, value);
          min = Math.min(min, value);
        }
      }
      if (stacked) {
        max = Math.max(max, stack);
        min = Math.min(min, stack);
      }
    });
    const ticks = niceTicks(min, max, 4);
    const domainMin = ticks[0];
    const domainMax = ticks[ticks.length - 1];
    const y = linearScale(domainMin, domainMax, plotHeight, 0);
    const zero = y(0);

    const groupCount = stacked ? 1 : Math.max(1, visibleIndexes.length);
    const groupWidth = Math.min(band * 0.7, MAX_BAR_WIDTH * groupCount + SURFACE_GAP * (groupCount - 1));
    const barWidth = Math.max(2, (groupWidth - SURFACE_GAP * (groupCount - 1)) / groupCount);

    const bands = categories.map((_, categoryIndex) => {
      const center = MARGIN.left + band * categoryIndex + band / 2;
      const start = center - groupWidth / 2;
      const bars: { seriesIndex: number; x: number; y: number; height: number }[] = [];
      let cumulative = 0;
      visibleIndexes.forEach((seriesIndex, slot) => {
        const value = values[seriesIndex][categoryIndex];
        if (value == null) return;
        const from = stacked ? cumulative : 0;
        cumulative += value;
        const to = stacked ? cumulative : value;
        const top = Math.min(y(from), y(to));
        const bottom = Math.max(y(from), y(to));
        // Odstęp w kolorze powierzchni: każdy segment krótszy o 2 px od strony danych.
        const gapAfter = stacked && slot < visibleIndexes.length - 1 ? SURFACE_GAP : 0;
        bars.push({
          seriesIndex,
          x: stacked ? start : start + slot * (barWidth + SURFACE_GAP),
          y: top,
          height: Math.max(0, bottom - top - gapAfter),
        });
      });
      return { center, bars };
    });

    return { plotWidth, plotHeight, band, barWidth, ticks, y, zero, bands };
  }, [width, height, categories, values, visibleIndexes, stacked]);

  const legendVisible = showLegend ?? series.length > 1;
  const activeRows = active != null ? series.map((entry, seriesIndex) => ({ key: entry.key, label: entry.label, color: seriesColor(seriesIndex), value: fmt(values[seriesIndex][active], entry.key) })) : [];
  const activeTop = active != null ? Math.min(...(geometry.bands[active]?.bars.map((bar) => bar.y) ?? [geometry.plotHeight])) : 0;
  const labelEvery = Math.max(1, Math.ceil(categories.length / Math.max(1, Math.floor(geometry.plotWidth / 64))));

  return (
    <div
      ref={containerRef}
      className={['creu-chart-root', className].filter(Boolean).join(' ')}
      data-hover={active != null || undefined}
      {...rest}
    >
      <ChartFrame ariaLabel={ariaLabel} animate={animate} width={width} height={height}>
        <g className="creu-chart__grid">
          {geometry.ticks.map((tick) => (
            <line key={tick} x1={MARGIN.left} x2={MARGIN.left + geometry.plotWidth} y1={MARGIN.top + geometry.y(tick)} y2={MARGIN.top + geometry.y(tick)} />
          ))}
        </g>
        <g className="creu-chart__axis">
          <line x1={MARGIN.left} x2={MARGIN.left + geometry.plotWidth} y1={MARGIN.top + geometry.zero} y2={MARGIN.top + geometry.zero} />
        </g>
        <g className="creu-chart__tick-labels">
          {geometry.ticks.map((tick) => (
            <text key={tick} x={MARGIN.left - 8} y={MARGIN.top + geometry.y(tick)} textAnchor="end" dominantBaseline="middle">
              {format(tick, 'axis')}
            </text>
          ))}
          {categories.map((category, categoryIndex) =>
            categoryIndex % labelEvery === 0 ? (
              <text key={categoryIndex} x={geometry.bands[categoryIndex].center} y={height - 8} textAnchor="middle">
                {category}
              </text>
            ) : null,
          )}
        </g>
        <g>
          {geometry.bands.map((band, categoryIndex) => (
            <g
              key={categoryIndex}
              className="creu-chart__bar-group"
              data-active={active === categoryIndex || undefined}
              data-series-count={visibleIndexes.length}
            >
              {band.bars.map((bar, barIndex) => {
                const isDataEnd = !stacked || barIndex === band.bars.length - 1;
                return (
                  <path
                    key={series[bar.seriesIndex].key}
                    className="creu-chart__bar"
                    d={isDataEnd ? topRoundedRect(bar.x, bar.y, geometry.barWidth, bar.height, CORNER) : topRoundedRect(bar.x, bar.y, geometry.barWidth, bar.height, 0)}
                    fill={seriesColor(bar.seriesIndex)}
                    style={stacked ? undefined : { animationDelay: `${categoryIndex * 20}ms` }}
                  />
                );
              })}
            </g>
          ))}
        </g>
        {/* Pola trafienia — jedno na kategorię, wyższe niż słupki; fokus pokazuje ten sam tooltip co hover */}
        <g className="creu-chart__hits">
          {categories.map((category, categoryIndex) => (
            <rect
              key={categoryIndex}
              className="creu-chart__hit"
              x={MARGIN.left + geometry.band * categoryIndex}
              y={MARGIN.top}
              width={geometry.band}
              height={geometry.plotHeight}
              tabIndex={0}
              role="img"
              aria-label={`${category}: ${series.map((entry, seriesIndex) => `${entry.label} ${fmt(values[seriesIndex][categoryIndex], entry.key)}`).join(', ')}`}
              onPointerEnter={() => setActive(categoryIndex)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(categoryIndex)}
              onBlur={() => setActive(null)}
            />
          ))}
        </g>
      </ChartFrame>
      {active != null ? (
        <ChartTooltip
          x={Math.min(Math.max(geometry.bands[active].center, 80), Math.max(80, width - 80))}
          y={MARGIN.top + activeTop}
          title={categories[active]}
          rows={activeRows}
        />
      ) : null}
      {legendVisible ? (
        <ChartLegend
          items={series.map((entry, index) => ({ key: entry.key, label: entry.label, color: seriesColor(index) }))}
          visible={visible}
          onToggle={toggleSeries}
        />
      ) : null}
      <ChartTable caption={ariaLabel} categories={categories} series={series} values={values} />
    </div>
  );
}

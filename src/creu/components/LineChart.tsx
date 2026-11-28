import { useMemo } from 'react';
import type { HTMLAttributes } from 'react';
import {
  CARTESIAN_MARGIN,
  ChartFrame,
  ChartLegend,
  ChartTable,
  ChartTooltip,
  cartesianGeometry,
  endLabels,
  formatValue,
  seriesColor,
  useChartSeriesState,
  useMeasuredWidth,
} from './chart-core';
import type { ChartRow, ChartSeries } from './chart-core';
import './LineChart.css';

export interface LineChartProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Wiersze: etykieta kategorii + wartości po kluczach serii. */
  data: ChartRow[];
  /** Serie w stałej kolejności — pierwsza dostaje pierwszy kolor palety. */
  series: ChartSeries[];
  /** Klucz etykiety kategorii w wierszu. Domyślnie "label". */
  categoryKey?: string;
  /** Wysokość wykresu w px. Domyślnie 240. */
  height?: number;
  /** Legenda; domyślnie widoczna przy dwóch i więcej seriach. */
  showLegend?: boolean;
  /** Bezpośrednie etykiety wartości na końcach linii (do 4 serii, bez kolizji). Domyślnie true. */
  showEndLabels?: boolean;
  /** Formatowanie wartości w tooltipie, etykietach i tabeli. */
  formatValue?: (value: number, key: string) => string;
  /** Animacja wejścia; wyłączona przy prefers-reduced-motion. Domyślnie true. */
  animate?: boolean;
  /** Krótki opis wykresu dla czytników ekranu. */
  'aria-label': string;
}

interface CartesianProps extends LineChartProps {
  /** Rysuje wypełnienie obszaru pod linią (Area Chart). */
  area?: boolean;
  /** Oś Y zaczyna się od zera (obszary zawsze, linie nie). */
  zeroBaseline?: boolean;
}

/** Wspólna implementacja wykresów liniowych i obszarowych (wewnętrzna). */
export function CartesianChart({
  data,
  series,
  categoryKey = 'label',
  height = 240,
  showLegend,
  showEndLabels = true,
  formatValue: format = formatValue,
  animate = true,
  area = false,
  zeroBaseline = false,
  className,
  'aria-label': ariaLabel,
  ...rest
}: CartesianProps) {
  const [containerRef, width] = useMeasuredWidth<HTMLDivElement>();
  const { categories, values, visible, active, setActive, toggleSeries } = useChartSeriesState(series, data, categoryKey);
  const fmt = (value: number | null, key: string) => (value == null ? '—' : format(value, key));
  const visibleIndexes = useMemo(
    () => series.map((entry, index) => (visible[entry.key] ? index : -1)).filter((index) => index >= 0),
    [series, visible],
  );

  const geometry = useMemo(
    () => cartesianGeometry(width, height, categories, values, visibleIndexes, zeroBaseline),
    [width, height, categories, values, visibleIndexes, zeroBaseline],
  );
  const labels = showEndLabels ? endLabels(geometry.lines, format, series) : [];
  const legendVisible = showLegend ?? series.length > 1;
  const labelEvery = Math.max(1, Math.ceil(categories.length / Math.max(1, Math.floor(geometry.plotWidth / 64))));
  const activeRows = active != null
    ? series.map((entry, seriesIndex) => ({ key: entry.key, label: entry.label, color: seriesColor(seriesIndex), value: fmt(values[seriesIndex][active], entry.key) }))
    : [];
  const activeTop = active != null
    ? Math.min(...geometry.lines.map((line) => line.points.find((point) => point.x === geometry.centers[active])?.y ?? Infinity), geometry.plotHeight)
    : 0;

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
            <line key={tick} x1={CARTESIAN_MARGIN.left} x2={CARTESIAN_MARGIN.left + geometry.plotWidth} y1={CARTESIAN_MARGIN.top + geometry.y(tick)} y2={CARTESIAN_MARGIN.top + geometry.y(tick)} />
          ))}
        </g>
        <g className="creu-chart__axis">
          <line x1={CARTESIAN_MARGIN.left} x2={CARTESIAN_MARGIN.left + geometry.plotWidth} y1={CARTESIAN_MARGIN.top + geometry.plotHeight} y2={CARTESIAN_MARGIN.top + geometry.plotHeight} />
        </g>
        <g>
          {geometry.ticks.map((tick) => (
            <text key={tick} x={CARTESIAN_MARGIN.left - 8} y={CARTESIAN_MARGIN.top + geometry.y(tick)} textAnchor="end" dominantBaseline="middle">
              {format(tick, 'axis')}
            </text>
          ))}
          {categories.map((category, categoryIndex) =>
            categoryIndex % labelEvery === 0 ? (
              <text key={categoryIndex} x={geometry.centers[categoryIndex]} y={height - 8} textAnchor="middle">
                {category}
              </text>
            ) : null,
          )}
          {labels.map((entry) => (
            <text key={series[entry.seriesIndex].key} className="creu-chart__end-label" x={entry.x} y={CARTESIAN_MARGIN.top + entry.y} dominantBaseline="middle">
              {entry.text}
            </text>
          ))}
        </g>
        {active != null ? (
          <g className="creu-chart__crosshair">
            <line x1={geometry.centers[active]} x2={geometry.centers[active]} y1={CARTESIAN_MARGIN.top} y2={CARTESIAN_MARGIN.top + geometry.plotHeight} />
          </g>
        ) : null}
        {geometry.lines.map((line) => {
          const color = seriesColor(line.seriesIndex);
          const d = line.points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x},${point.y}`).join(' ');
          const last = line.points[line.points.length - 1];
          return (
            <g key={series[line.seriesIndex].key} className="creu-chart__series">
              {area && last ? (
                <path
                  className="creu-chart__area"
                  d={`${d} L${last.x},${CARTESIAN_MARGIN.top + geometry.y(0)} L${line.points[0].x},${CARTESIAN_MARGIN.top + geometry.y(0)} Z`}
                  fill={color}
                  fillOpacity={0.1}
                />
              ) : null}
              <path className="creu-chart__line" d={d} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
              {line.points.map((point, pointIndex) => {
                const isActive = active != null && point.x === geometry.centers[active];
                return (
                  <circle
                    key={pointIndex}
                    cx={point.x}
                    cy={point.y}
                    r={isActive ? 6 : 4}
                    fill={color}
                    style={{ stroke: 'var(--creu-surface)' }}
                    strokeWidth={2}
                  />
                );
              })}
              {last ? <circle cx={last.x} cy={last.y} r={5} fill={color} style={{ stroke: 'var(--creu-surface)' }} strokeWidth={2} /> : null}
            </g>
          );
        })}
        <g className="creu-chart__hits">
          {categories.map((category, categoryIndex) => (
            <rect
              key={categoryIndex}
              className="creu-chart__hit"
              x={CARTESIAN_MARGIN.left + geometry.band * categoryIndex}
              y={CARTESIAN_MARGIN.top}
              width={geometry.band}
              height={geometry.plotHeight}
              tabIndex={0}
              role="img"
              aria-label={`${category}: ${visibleIndexes.map((seriesIndex) => `${series[seriesIndex].label} ${fmt(values[seriesIndex][categoryIndex], series[seriesIndex].key)}`).join(', ')}`}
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
          x={Math.min(Math.max(geometry.centers[active], 80), Math.max(80, width - 80))}
          y={CARTESIAN_MARGIN.top + activeTop}
          title={categories[active]}
          rows={activeRows}
        />
      ) : null}
      {legendVisible ? (
        <ChartLegend
          shape="line"
          items={series.map((entry, index) => ({ key: entry.key, label: entry.label, color: seriesColor(index) }))}
          visible={visible}
          onToggle={toggleSeries}
        />
      ) : null}
      <ChartTable caption={ariaLabel} categories={categories} series={series} values={values} />
    </div>
  );
}

/** Line Chart — linie 2 px ze znacznikami, celownik i tooltip, etykiety końcowe, legenda. */
export function LineChart(props: LineChartProps) {
  return <CartesianChart {...props} />;
}

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useCallback, useLayoutEffect, useRef } from 'react';
import type { CSSProperties, HTMLAttributes } from 'react';
import { spaceClass, toLength } from './space';
import type { CreuSpace } from './space';
import './Grid.css';

export type GridAlignItems = 'start' | 'center' | 'end' | 'stretch';
export type GridJustifyContent = 'start' | 'center' | 'end' | 'between';

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  /** Column count, or "auto" — as many columns as fit at minItemWidth. Defaults to "auto". */
  columns?: number | 'auto';
  /** Minimum column width for columns="auto". Defaults to 200. */
  minItemWidth?: number | string;
  /** Gap between items. Defaults to "md". */
  gap?: CreuSpace;
  /** Horizontal gap — overrides gap. */
  columnGap?: CreuSpace;
  /** Vertical gap — overrides gap. */
  rowGap?: CreuSpace;
  /** Alignment of items within their cell (align-items). Defaults to "stretch". */
  align?: GridAlignItems;
  /** Distribution of tracks when they do not fill the width (justify-content). Defaults to "start". */
  justify?: GridJustifyContent;
}

const alignClass: Record<GridAlignItems, string> = {
  start: 'creu-grid--align-start',
  center: 'creu-grid--align-center',
  end: 'creu-grid--align-end',
  stretch: 'creu-grid--align-stretch',
};

const justifyClass: Record<GridJustifyContent, string> = {
  start: 'creu-grid--justify-start',
  center: 'creu-grid--justify-center',
  end: 'creu-grid--justify-end',
  between: 'creu-grid--justify-between',
};

/** Number of laid-out tracks from the resolved grid (Chrome / Firefox / Safari report ready pixel widths). */
const countColumns = (node: HTMLElement): number => {
  const tracks = getComputedStyle(node).gridTemplateColumns.split(' ');
  const sized = tracks.filter((track) => track.endsWith('px'));
  return sized.length > 0 ? sized.length : 1;
};

/**
 * Grid — a CSS grid. In "auto" mode the browser picks the columns (auto-fill with a
 * minimum width), so responsiveness needs no JavaScript. The script only passes the
 * actual column count to GridItems, so spans do not run past the grid.
 */
export const Grid = forwardRef<HTMLDivElement, GridProps>(function Grid(
  {
    columns = 'auto',
    minItemWidth = 200,
    gap = 'md',
    columnGap,
    rowGap,
    align = 'stretch',
    justify = 'start',
    className,
    style,
    ...rest
  },
  ref,
) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  // One callback ref chains the internal ref (measuring) with the app's ref; stable, so it never detaches mid-render.
  const setRef = useCallback(
    (node: HTMLDivElement | null): void | (() => void) => {
      gridRef.current = node;
      if (typeof ref === 'function') return ref(node);
      if (ref) ref.current = node;
      return undefined;
    },
    [ref],
  );

  // In "auto" mode the column count is only known after layout. The value is written straight to the DOM
  // (no state), and useLayoutEffect plus ResizeObserver run before paint — no flicker.
  useLayoutEffect(() => {
    const node = gridRef.current;
    if (!node || columns !== 'auto') return undefined;
    let lastWidth = -1;

    const sync = () => {
      // Reacts only to width changes: our own write changes the height, so it must not re-trigger the measurement.
      const width = node.getBoundingClientRect().width;
      if (width === lastWidth) return;
      lastWidth = width;
      // Measure at span 1 every time: then no item creates an implicit track
      // and the track count is exact, even after the grid narrows.
      node.style.setProperty('--creu-grid-cols', '1');
      const count = countColumns(node);
      node.style.setProperty('--creu-grid-cols', String(count));
    };

    sync();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', sync);
      return () => window.removeEventListener('resize', sync);
    }
    const observer = new ResizeObserver(sync);
    observer.observe(node);
    return () => observer.disconnect();
  }, [columns]);

  const classes = [
    'creu-grid',
    spaceClass('grid', 'gap', gap),
    alignClass[align],
    justifyClass[justify],
  ];
  if (columnGap) classes.push(spaceClass('grid', 'col', columnGap));
  if (rowGap) classes.push(spaceClass('grid', 'row', rowGap));
  if (className) classes.push(className);

  // min(100%, min) guarantees a single column even below the minimum width (320 px without scrolling).
  // With an explicit column count the span limit is known up front; in "auto" mode the measurement fills it in.
  const gridStyle = {
    gridTemplateColumns:
      columns === 'auto'
        ? `repeat(auto-fill, minmax(min(100%, ${toLength(minItemWidth)}), 1fr))`
        : `repeat(${columns}, minmax(0, 1fr))`,
    ...(columns === 'auto' ? {} : { '--creu-grid-cols': columns }),
    ...style,
  } as CSSProperties;

  return <div ref={setRef} className={classes.join(' ')} style={gridStyle} {...rest} />;
});

export interface GridItemProps extends HTMLAttributes<HTMLDivElement> {
  /** How many columns the item spans, or "full" (the whole row). Defaults to one. */
  span?: number | 'full';
}

/** GridItem — a grid cell; a span wider than the column count is clamped to the full row. */
export const GridItem = forwardRef<HTMLDivElement, GridItemProps>(function GridItem(
  { span, className, style, ...rest },
  ref,
) {
  const classes = ['creu-grid__item'];
  if (span === 'full') classes.push('creu-grid__item--full');
  if (className) classes.push(className);

  const spanStyle: CSSProperties | undefined =
    typeof span === 'number' ? ({ '--creu-grid-span': span } as CSSProperties) : undefined;

  return (
    <div
      ref={ref}
      className={classes.join(' ')}
      data-span={typeof span === 'number' ? span : undefined}
      style={spanStyle ? { ...spanStyle, ...style } : style}
      {...rest}
    />
  );
});

import { forwardRef, useCallback, useLayoutEffect, useRef } from 'react';
import type { CSSProperties, HTMLAttributes } from 'react';
import { spaceClass, toLength } from './space';
import type { CreuSpace } from './space';
import './Grid.css';

export type GridAlignItems = 'start' | 'center' | 'end' | 'stretch';
export type GridJustifyContent = 'start' | 'center' | 'end' | 'between';

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  /** Liczba kolumn albo "auto" — tyle kolumn, ile się zmieści przy minItemWidth. Domyślnie "auto". */
  columns?: number | 'auto';
  /** Najmniejsza szerokość kolumny dla columns="auto". Domyślnie 200. */
  minItemWidth?: number | string;
  /** Odstęp między elementami. Domyślnie "md". */
  gap?: CreuSpace;
  /** Odstęp poziomy — nadpisuje gap. */
  columnGap?: CreuSpace;
  /** Odstęp pionowy — nadpisuje gap. */
  rowGap?: CreuSpace;
  /** Wyrównanie elementów w komórce (align-items). Domyślnie "stretch". */
  align?: GridAlignItems;
  /** Rozmieszczenie torów, gdy nie wypełniają szerokości (justify-content). Domyślnie "start". */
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

/** Liczba ułożonych torów z ułożonej siatki (Chrome / Firefox / Safari podają gotowe szerokości w px). */
const countColumns = (node: HTMLElement): number => {
  const tracks = getComputedStyle(node).gridTemplateColumns.split(' ');
  const sized = tracks.filter((track) => track.endsWith('px'));
  return sized.length > 0 ? sized.length : 1;
};

/**
 * Grid — siatka CSS. W trybie "auto" kolumny dobiera przeglądarka (auto-fill z minimalną
 * szerokością), więc responsywność nie potrzebuje JavaScriptu. Skrypt tylko podaje
 * GridItemom faktyczną liczbę kolumn, żeby span nie wychodził poza siatkę.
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

  // Jeden callback ref łączy ref wewnętrzny (pomiar) z refem aplikacji; stabilny, żeby nie odpinać się co render.
  const setRef = useCallback(
    (node: HTMLDivElement | null): void | (() => void) => {
      gridRef.current = node;
      if (typeof ref === 'function') return ref(node);
      if (ref) ref.current = node;
      return undefined;
    },
    [ref],
  );

  // Liczba kolumn w trybie "auto" jest znana dopiero po ułożeniu. Zapis idzie prosto do DOM
  // (bez stanu), a useLayoutEffect i ResizeObserver pracują przed malowaniem — bez migotania.
  useLayoutEffect(() => {
    const node = gridRef.current;
    if (!node || columns !== 'auto') return undefined;
    let lastWidth = -1;

    const sync = () => {
      // Reaguje tylko na zmianę szerokości: własny zapis zmienia wysokość i nie może zapętlić pomiaru.
      const width = node.getBoundingClientRect().width;
      if (width === lastWidth) return;
      lastWidth = width;
      // Pomiar zawsze przy spanie 1: wtedy żaden element nie tworzy toru niejawnego
      // i liczba torów jest dokładna, także po zwężeniu siatki.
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

  // min(100%, min) gwarantuje jedną kolumnę także poniżej minimalnej szerokości (320 px bez przewijania).
  // W trybie z liczbą kolumn granica spanu jest znana od razu; w "auto" wpisuje ją pomiar.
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
  /** Liczba kolumn, które element zajmuje, albo "full" (cały wiersz). Domyślnie jedna. */
  span?: number | 'full';
}

/** GridItem — komórka siatki; span szerszy niż liczba kolumn jest przycinany do całości wiersza. */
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

import { Children, forwardRef } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { spaceClass, toLength } from './space';
import type { CreuSpace } from './space';
import './Masonry.css';

export interface MasonryProps extends HTMLAttributes<HTMLDivElement> {
  /** Liczba kolumn albo "auto" — tyle, ile się zmieści przy minColumnWidth. Domyślnie "auto". */
  columns?: number | 'auto';
  /** Najmniejsza szerokość kolumny dla columns="auto". Domyślnie 220. */
  minColumnWidth?: number | string;
  /** Odstęp między kafelkami — w poziomie i w pionie. Domyślnie "md". */
  gap?: CreuSpace;
  /** Kafelki — każdy dziecko dostaje własną komórkę. */
  children?: ReactNode;
}

/**
 * Masonry — kolumny o nierównych kafelkach, ułożone bez luk w wierszach (CSS multi-column, bez JS).
 * Kolejność w DOM jest kolejnością czytania: wizualnie kolumny biegną od góry do dołu,
 * a kolejne kolumny od lewej do prawej — jak w tekście wielokolumnowym.
 */
export const Masonry = forwardRef<HTMLDivElement, MasonryProps>(function Masonry(
  { columns = 'auto', minColumnWidth = 220, gap = 'md', className, style, children, ...rest },
  ref,
) {
  const classes = ['creu-masonry', spaceClass('masonry', 'gap', gap)];
  if (className) classes.push(className);

  // Szerokość kolumny zamiast liczby: przeglądarka sama dobiera liczbę do dostępnej szerokości.
  const columnStyle = {
    ...(columns === 'auto'
      ? { columnWidth: toLength(minColumnWidth), columnCount: 'auto' }
      : { columnCount: columns, columnWidth: 'auto' }),
    ...style,
  } as CSSProperties;

  return (
    <div ref={ref} className={classes.join(' ')} style={columnStyle} {...rest}>
      {Children.map(children, (child, index) => (
        <div key={index} className="creu-masonry__item">
          {child}
        </div>
      ))}
    </div>
  );
});

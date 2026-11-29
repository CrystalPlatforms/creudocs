// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { Children, forwardRef } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { spaceClass, toLength } from './space';
import type { CreuSpace } from './space';
import './Masonry.css';

export interface MasonryProps extends HTMLAttributes<HTMLDivElement> {
  /** Number of columns, or "auto" — as many as fit at minColumnWidth. Defaults to "auto". */
  columns?: number | 'auto';
  /** Smallest column width for columns="auto". Defaults to 220. */
  minColumnWidth?: number | string;
  /** Gap between tiles — horizontal and vertical. Defaults to "md". */
  gap?: CreuSpace;
  /** Tiles — each child gets its own cell. */
  children?: ReactNode;
}

/**
 * Masonry — columns of uneven tiles, laid out without row gaps (CSS multi-column, no JS).
 * DOM order is the reading order: visually, columns run top to bottom,
 * then successive columns run left to right — like multi-column text.
 */
export const Masonry = forwardRef<HTMLDivElement, MasonryProps>(function Masonry(
  { columns = 'auto', minColumnWidth = 220, gap = 'md', className, style, children, ...rest },
  ref,
) {
  const classes = ['creu-masonry', spaceClass('masonry', 'gap', gap)];
  if (className) classes.push(className);

  // Column width instead of count: the browser picks the count that fits the available width.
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

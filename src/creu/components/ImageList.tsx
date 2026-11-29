// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Image } from './Image';
import './ImageList.css';

/** A single tile of an image list. */
export interface ImageListItem {
  /** Image URL. */
  src: string;
  /** Alternative text; an empty string = decorative (the title then carries the name). */
  alt: string;
  /** Title on the overlay. */
  title?: ReactNode;
  /** Subtitle below the title. */
  subtitle?: ReactNode;
  /** Tile aspect ratio. Defaults to 1 (square). */
  ratio?: number | string;
  /** URL — the tile becomes a link. */
  href?: string;
}

/** When the title overlay is visible. */
export type ImageListOverlay = 'always' | 'hover' | 'none';

export interface ImageListProps extends HTMLAttributes<HTMLUListElement> {
  /** Tiles. */
  items: ImageListItem[];
  /** Column count, or "auto" — as many columns as fit at minColumnWidth. Defaults to "auto". */
  columns?: number | 'auto';
  /** Minimum column width for columns="auto". Defaults to 160. */
  minColumnWidth?: number | string;
  /** Gap between tiles. Defaults to "md". */
  gap?: 'sm' | 'md' | 'lg';
  /** Title overlay: always, on hover, or never. Defaults to "always". */
  overlay?: ImageListOverlay;
  /** Image zoom (1.1) on tile hover, clipped inside the tile. Defaults to false. */
  zoomOnHover?: boolean;
}

const gapClass: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'creu-image-list--gap-sm',
  md: 'creu-image-list--gap-md',
  lg: 'creu-image-list--gap-lg',
};

/** Image List — a responsive image grid with a title / subtitle overlay. */
export const ImageList = forwardRef<HTMLUListElement, ImageListProps>(function ImageList(
  { items, columns = 'auto', minColumnWidth = 160, gap = 'md', overlay = 'always', zoomOnHover = false, className, style, ...rest },
  ref,
) {
  const classes = ['creu-image-list', gapClass[gap], `creu-image-list--overlay-${overlay}`];
  if (zoomOnHover) classes.push('creu-image-list--zoom');
  if (className) classes.push(className);

  const gridStyle: CSSProperties = {
    gridTemplateColumns:
      columns === 'auto'
        ? `repeat(auto-fill, minmax(min(100%, ${typeof minColumnWidth === 'number' ? `${minColumnWidth}px` : minColumnWidth}), 1fr))`
        : `repeat(${columns}, minmax(0, 1fr))`,
    ...style,
  };

  return (
    <ul ref={ref} role="list" className={classes.join(' ')} style={gridStyle} {...rest}>
      {items.map((item, index) => {
        const hasCaption = item.title != null || item.subtitle != null;
        const caption = hasCaption ? (
          <span className="creu-image-list__overlay">
            {item.title != null ? <span className="creu-image-list__title">{item.title}</span> : null}
            {item.subtitle != null ? <span className="creu-image-list__subtitle">{item.subtitle}</span> : null}
          </span>
        ) : null;

        // Link tile: the name comes from the title, or from alt when there is none.
        const linkLabel = item.title == null && item.alt ? item.alt : undefined;

        return (
          <li key={index} className="creu-image-list__item">
            {item.href != null ? (
              <a className="creu-image-list__tile" href={item.href} aria-label={linkLabel}>
                <Image src={item.src} alt={item.title != null ? '' : item.alt} aspectRatio={item.ratio ?? 1} radius="none" />
                {caption}
              </a>
            ) : (
              <div className="creu-image-list__tile">
                <Image src={item.src} alt={item.alt} aspectRatio={item.ratio ?? 1} radius="none" />
                {caption}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
});

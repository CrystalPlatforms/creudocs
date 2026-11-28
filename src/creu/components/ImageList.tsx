import { forwardRef } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Image } from './Image';
import './ImageList.css';

/** Jeden kafelek listy obrazków. */
export interface ImageListItem {
  /** Adres obrazka. */
  src: string;
  /** Tekst alternatywny; pusty string = dekoracyjny (nazwę niesie wtedy tytuł). */
  alt: string;
  /** Tytuł na nakładce. */
  title?: ReactNode;
  /** Podtytuł pod tytułem. */
  subtitle?: ReactNode;
  /** Proporcje kafelka. Domyślnie 1 (kwadrat). */
  ratio?: number | string;
  /** Adres — kafelek staje się linkiem. */
  href?: string;
}

/** Kiedy widoczna jest nakładka z tytułem. */
export type ImageListOverlay = 'always' | 'hover' | 'none';

export interface ImageListProps extends HTMLAttributes<HTMLUListElement> {
  /** Kafelki. */
  items: ImageListItem[];
  /** Liczba kolumn albo "auto" — tyle kolumn, ile się zmieści przy minColumnWidth. Domyślnie "auto". */
  columns?: number | 'auto';
  /** Najmniejsza szerokość kolumny dla columns="auto". Domyślnie 160. */
  minColumnWidth?: number | string;
  /** Odstęp między kafelkami. Domyślnie "md". */
  gap?: 'sm' | 'md' | 'lg';
  /** Nakładka z tytułem: zawsze, po najechaniu albo wcale. Domyślnie "always". */
  overlay?: ImageListOverlay;
  /** Powiększenie obrazka (1.1) po najechaniu na kafelek, przycięte w kafelku. Domyślnie false. */
  zoomOnHover?: boolean;
}

const gapClass: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'creu-image-list--gap-sm',
  md: 'creu-image-list--gap-md',
  lg: 'creu-image-list--gap-lg',
};

/** Image List — responsywna siatka obrazków z nakładką tytuł / podtytuł. */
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

        // Kafelek-link: nazwa z tytułu, a gdy go nie ma — z alt.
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

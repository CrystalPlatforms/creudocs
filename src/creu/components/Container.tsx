import { forwardRef } from 'react';
import type { ElementType, HTMLAttributes } from 'react';
import { spaceClass } from './space';
import type { CreuSpace } from './space';
import './Container.css';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /** Element wyjściowy, np. "header", "main", "footer". Domyślnie "div". */
  as?: ElementType;
  /** Największa szerokość treści. Domyślnie "md" (760 px). */
  maxWidth?: ContainerSize;
  /** Odstęp poziomy ze skali — działa też przy szerokości poniżej maksimum. Domyślnie "md". */
  padding?: CreuSpace;
}

const sizeClass: Record<ContainerSize, string> = {
  sm: 'creu-container--sm',
  md: 'creu-container--md',
  lg: 'creu-container--lg',
  xl: 'creu-container--xl',
  full: 'creu-container--full',
};

/** Container — wyśrodkowana kolumna treści z ograniczoną szerokością i poziomym odstępem. */
export const Container = forwardRef<HTMLElement, ContainerProps>(function Container(
  { as, maxWidth = 'md', padding = 'md', className, ...rest },
  ref,
) {
  // Unia tagów nie typuje się prosto z jednym refem — rzutowanie jak w Item i Typography.
  const Tag = (as ?? 'div') as ElementType;

  const classes = ['creu-container', sizeClass[maxWidth], spaceClass('container', 'pad', padding)];
  if (className) classes.push(className);

  return <Tag ref={ref} className={classes.join(' ')} {...rest} />;
});

import { forwardRef } from 'react';
import type { ElementType, HTMLAttributes } from 'react';
import { spaceClass } from './space';
import type { CreuSpace } from './space';
import './Box.css';

export type { CreuSpace };
export type BoxSurface = 'plain' | 'raised' | 'inset' | 'bordered';
export type BoxRadius = 'none' | 'sm' | 'md' | 'lg';

export interface BoxProps extends HTMLAttributes<HTMLElement> {
  /** Element wyjściowy, np. "section", "aside", "li". Domyślnie "div". */
  as?: ElementType;
  /** Wygląd powierzchni — jak w Card. Domyślnie "plain" (bez tła i obramowania). */
  surface?: BoxSurface;
  /** Odstęp wewnątrz ze skali. Domyślnie "md". */
  padding?: CreuSpace;
  /** Zaokrąglenie rogów. Domyślnie "md". */
  radius?: BoxRadius;
  /** Dodaje obramowanie do dowolnej powierzchni, np. do raised. */
  bordered?: boolean;
}

const surfaceClass: Record<BoxSurface, string> = {
  plain: 'creu-box--surface-plain',
  raised: 'creu-box--surface-raised',
  inset: 'creu-box--surface-inset',
  bordered: 'creu-box--surface-bordered',
};

const radiusClass: Record<BoxRadius, string> = {
  none: 'creu-box--radius-none',
  sm: 'creu-box--radius-sm',
  md: 'creu-box--radius-md',
  lg: 'creu-box--radius-lg',
};

/**
 * Box — generyczny blok: odstęp, powierzchnia, promień. Sam nie układa dzieci
 * (zwykły blok); to prymityw, z którego korzystają pozostałe komponenty układu.
 */
export const Box = forwardRef<HTMLElement, BoxProps>(function Box(
  {
    as,
    surface = 'plain',
    padding = 'md',
    radius = 'md',
    bordered = false,
    className,
    ...rest
  },
  ref,
) {
  // Unia tagów nie typuje się prosto z jednym refem — rzutowanie jak w Item i Typography.
  const Tag = (as ?? 'div') as ElementType;

  const classes = [
    'creu-box',
    surfaceClass[surface],
    spaceClass('box', 'pad', padding),
    radiusClass[radius],
  ];
  if (bordered) classes.push('creu-box--bordered');

  return (
    <Tag ref={ref} className={classes.join(' ')} {...rest} />
  );
});

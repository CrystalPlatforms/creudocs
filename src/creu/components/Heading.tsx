import type { ElementType } from 'react';
import { Typography } from './Typography';
import type { TypographyProps, TypographySize } from './Typography';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** Poziom nagłówka mapuje się na stały stopień ze skali Creu. */
const levelSize: Record<HeadingLevel, TypographySize> = {
  1: '4xl',
  2: '3xl',
  3: '2xl',
  4: 'xl',
  5: 'lg',
  6: 'md',
};

export interface HeadingProps extends Omit<TypographyProps, 'size' | 'weight' | 'as'> {
  /** Poziom semantyczny h1–h6, decyduje też o stopieniu. Domyślnie 2. */
  level?: HeadingLevel;
}

/** Nagłówek — semantyczny alias na Typography (h1–h6, waga 500). */
export function Heading({ level = 2, className, ...rest }: HeadingProps) {
  const classes = className ? `creu-heading ${className}` : 'creu-heading';

  return (
    <Typography
      as={`h${level}` as ElementType}
      size={levelSize[level]}
      weight={500}
      className={classes}
      {...rest}
    />
  );
}

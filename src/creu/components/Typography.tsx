import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import './Typography.css';

export type TypographySize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
export type TypographyTone = 'default' | 'muted' | 'accent' | 'destructive';
export type TypographyWeight = 400 | 500;
export type TypographyFamily = 'sans' | 'serif' | 'mono';

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  /** Element wyjściowy, np. "span", "p", "div". Domyślnie "span". */
  as?: ElementType;
  /** Rozmiar ze skali Creu. Domyślnie "md". */
  size?: TypographySize;
  /** Kolor tekstu. Domyślnie "default" (dziedziczy). */
  tone?: TypographyTone;
  /** Grubość. 500 jest prawdziwe w mono; w sans przeglądarka ją syntetyzuje. Domyślnie 400. */
  weight?: TypographyWeight;
  /** Rodzaj czcionki z CRS-Theme. Domyślnie "sans" (ABeeZee). */
  family?: TypographyFamily;
  /** Ucina jedną linię wielokropkiem. */
  truncate?: boolean;
  /** Treść tekstu. */
  children?: ReactNode;
}

const sizeClass: Record<TypographySize, string> = {
  xs: 'creu-typography--xs',
  sm: 'creu-typography--sm',
  md: 'creu-typography--md',
  lg: 'creu-typography--lg',
  xl: 'creu-typography--xl',
  '2xl': 'creu-typography--2xl',
  '3xl': 'creu-typography--3xl',
  '4xl': 'creu-typography--4xl',
};

const toneClass: Record<TypographyTone, string> = {
  default: 'creu-typography--default',
  muted: 'creu-typography--muted',
  accent: 'creu-typography--accent',
  destructive: 'creu-typography--destructive',
};

const familyClass: Record<TypographyFamily, string> = {
  sans: 'creu-typography--sans',
  serif: 'creu-typography--serif',
  mono: 'creu-typography--mono',
};

export function Typography({
  as,
  size = 'md',
  tone = 'default',
  weight = 400,
  family = 'sans',
  truncate = false,
  className,
  children,
  ...rest
}: TypographyProps) {
  const Tag = (as ?? 'span') as ElementType;
  const classes = [
    'creu-typography',
    sizeClass[size],
    toneClass[tone],
    familyClass[family],
  ];
  if (weight === 500) classes.push('creu-typography--weight-500');
  if (truncate) classes.push('creu-typography--truncate');
  if (truncate) classes.push('creu-typography--truncate');
  if (className) classes.push(className);

  return (
    <Tag className={classes.join(' ')} {...rest}>
      {children}
    </Tag>
  );
}

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import './Typography.css';

export type TypographySize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
export type TypographyTone = 'default' | 'muted' | 'accent' | 'destructive';
export type TypographyWeight = 400 | 500;
export type TypographyFamily = 'sans' | 'serif' | 'mono';

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  /** Underlying element, e.g. "span", "p", "div". Defaults to "span". */
  as?: ElementType;
  /** Size from the Creu scale. Defaults to "md". */
  size?: TypographySize;
  /** Text color. Defaults to "default" (inherits). */
  tone?: TypographyTone;
  /** Weight. 500 is real in mono; in sans the browser synthesizes it. Defaults to 400. */
  weight?: TypographyWeight;
  /** Font family from CRS-Theme. Defaults to "sans" (ABeeZee). */
  family?: TypographyFamily;
  /** Clips a single line with an ellipsis. */
  truncate?: boolean;
  /** Text content. */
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
  if (className) classes.push(className);

  return (
    <Tag className={classes.join(' ')} {...rest}>
      {children}
    </Tag>
  );
}

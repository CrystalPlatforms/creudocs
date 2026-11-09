import type { HTMLAttributes, ReactNode } from 'react';
import './Pill.css';

export type PillVariant = 'neutral' | 'accent' | 'destructive';
export type PillSize = 'sm' | 'md';

export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
  /** Kolor pigułki. Domyślnie "neutral". */
  variant?: PillVariant;
  /** Rozmiar. Domyślnie "md". */
  size?: PillSize;
  /** Kropka statusu przed tekstem. */
  dot?: boolean;
  /** Treść pigułki. */
  children: ReactNode;
}

const variantClass: Record<PillVariant, string> = {
  neutral: 'creu-pill--neutral',
  accent: 'creu-pill--accent',
  destructive: 'creu-pill--destructive',
};

const sizeClass: Record<PillSize, string> = {
  sm: 'creu-pill--sm',
  md: 'creu-pill--md',
};

export function Pill({
  variant = 'neutral',
  size = 'md',
  dot = false,
  className,
  children,
  ...rest
}: PillProps) {
  const classes = ['creu-pill', variantClass[variant], sizeClass[size]];
  if (className) classes.push(className);

  return (
    <span className={classes.join(' ')} {...rest}>
      {dot ? <span className="creu-pill__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

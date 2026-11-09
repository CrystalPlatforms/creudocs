import type { HTMLAttributes, ReactNode } from 'react';
import './Marker.css';

export type MarkerVariant = 'neutral' | 'accent' | 'destructive';

export interface MarkerProps extends HTMLAttributes<HTMLElement> {
  /** Kolor zakreślenia. Domyślnie "neutral". */
  variant?: MarkerVariant;
  /** Zakreślony fragment tekstu. */
  children: ReactNode;
}

const variantClass: Record<MarkerVariant, string> = {
  neutral: 'creu-marker--neutral',
  accent: 'creu-marker--accent',
  destructive: 'creu-marker--destructive',
};

/** Zakreślacz — miękka obudowa wokół fragmentu tekstu, odpowiednik <mark>. */
export function Marker({
  variant = 'neutral',
  className,
  children,
  ...rest
}: MarkerProps) {
  const classes = ['creu-marker', variantClass[variant]];
  if (className) classes.push(className);

  return (
    <mark className={classes.join(' ')} {...rest}>
      {children}
    </mark>
  );
}

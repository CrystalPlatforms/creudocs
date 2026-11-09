import type { HTMLAttributes } from 'react';
import './StatusDot.css';

export type StatusDotVariant = 'neutral' | 'accent' | 'destructive';
export type StatusDotSize = 'sm' | 'md' | 'lg';

export interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  /** Kolor kropki. Domyślnie "neutral". */
  variant?: StatusDotVariant;
  /** Rozmiar. Domyślnie "md". */
  size?: StatusDotSize;
  /** Miękko oddychający pierścień wokół kropki (wyłączany przy reduced motion). */
  pulse?: boolean;
  /** Dostępna nazwa statusu dla czytników ekranu. Bez niej kropka jest dekoracyjna. */
  label?: string;
}

const variantClass: Record<StatusDotVariant, string> = {
  neutral: 'creu-status-dot--neutral',
  accent: 'creu-status-dot--accent',
  destructive: 'creu-status-dot--destructive',
};

const sizeClass: Record<StatusDotSize, string> = {
  sm: 'creu-status-dot--sm',
  md: 'creu-status-dot--md',
  lg: 'creu-status-dot--lg',
};

export function StatusDot({
  variant = 'neutral',
  size = 'md',
  pulse = false,
  label,
  className,
  ...rest
}: StatusDotProps) {
  const classes = ['creu-status-dot', variantClass[variant], sizeClass[size]];
  if (pulse) classes.push('creu-status-dot--pulse');
  if (className) classes.push(className);

  return (
    <span
      className={classes.join(' ')}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    />
  );
}

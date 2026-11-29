// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes } from 'react';
import './StatusDot.css';

export type StatusDotVariant = 'neutral' | 'accent' | 'destructive';
export type StatusDotSize = 'sm' | 'md' | 'lg';

export interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  /** Dot color. Defaults to "neutral". */
  variant?: StatusDotVariant;
  /** Size. Defaults to "md". */
  size?: StatusDotSize;
  /** Softly breathing ring around the dot (turned off under reduced motion). */
  pulse?: boolean;
  /** Accessible status name for screen readers. Without it the dot is decorative. */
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

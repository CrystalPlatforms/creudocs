// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes, ReactNode } from 'react';
import './Badge.css';

export type BadgeVariant = 'neutral' | 'accent' | 'destructive';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Label color. Defaults to "neutral". */
  variant?: BadgeVariant;
  /** Size. Defaults to "md". */
  size?: BadgeSize;
  /** Status dot before the text. */
  dot?: boolean;
  /** Label content. */
  children: ReactNode;
}

const variantClass: Record<BadgeVariant, string> = {
  neutral: 'creu-badge--neutral',
  accent: 'creu-badge--accent',
  destructive: 'creu-badge--destructive',
};

const sizeClass: Record<BadgeSize, string> = {
  sm: 'creu-badge--sm',
  md: 'creu-badge--md',
  lg: 'creu-badge--lg',
};

export function Badge({
  variant = 'neutral',
  size = 'md',
  dot = false,
  className,
  children,
  ...rest
}: BadgeProps) {
  const classes = ['creu-badge', variantClass[variant], sizeClass[size]];
  if (className) classes.push(className);

  return (
    <span className={classes.join(' ')} {...rest}>
      {dot ? <span className="creu-badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

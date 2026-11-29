// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes, ReactNode } from 'react';
import './Marker.css';

export type MarkerVariant = 'neutral' | 'accent' | 'destructive';

export interface MarkerProps extends HTMLAttributes<HTMLElement> {
  /** Highlight color. Defaults to "neutral". */
  variant?: MarkerVariant;
  /** The highlighted text fragment. */
  children: ReactNode;
}

const variantClass: Record<MarkerVariant, string> = {
  neutral: 'creu-marker--neutral',
  accent: 'creu-marker--accent',
  destructive: 'creu-marker--destructive',
};

/** Highlighter — a soft wrapper around a text fragment, the counterpart of <mark>. */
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

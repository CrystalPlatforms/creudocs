// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes, ReactNode } from 'react';
import './Kbd.css';

export type KbdSize = 'sm' | 'md';

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  /** Key size. Defaults to "md". */
  size?: KbdSize;
  /** Key name or character. */
  children: ReactNode;
}

const sizeClass: Record<KbdSize, string> = {
  sm: 'creu-kbd--sm',
  md: 'creu-kbd--md',
};

/** Key — a keyboard shortcut in a cap with a slight neumorphic lift. */
export function Kbd({
  size = 'md',
  className,
  children,
  ...rest
}: KbdProps) {
  const classes = ['creu-kbd', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <kbd className={classes.join(' ')} {...rest}>
      {children}
    </kbd>
  );
}

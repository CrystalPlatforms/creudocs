import type { HTMLAttributes, ReactNode } from 'react';
import './Kbd.css';

export type KbdSize = 'sm' | 'md';

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  /** Rozmiar klawisza. Domyślnie "md". */
  size?: KbdSize;
  /** Nazwa klawisza lub znak. */
  children: ReactNode;
}

const sizeClass: Record<KbdSize, string> = {
  sm: 'creu-kbd--sm',
  md: 'creu-kbd--md',
};

/** Klawisz — podsłuchiwany skrót w capce z lekkim uniesieniem neumorficznym. */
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

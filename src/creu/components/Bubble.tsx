// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes, ReactNode } from 'react';
import './Bubble.css';

export interface BubbleProps extends HTMLAttributes<HTMLDivElement> {
  /** Own bubble — in the Creu accent, with a tail on the right. Defaults to false. */
  own?: boolean;
  /** Bubble content. */
  children?: ReactNode;
}

/** Bubble — a single chat bubble, without author metadata. */
export const Bubble = function Bubble({
  own = false,
  children,
  className,
  ...rest
}: BubbleProps) {
  const classes = ['creu-bubble'];
  if (own) classes.push('creu-bubble--own');
  if (className) classes.push(className);

  return (
    <div className={classes.join(' ')} {...rest}>
      {children}
    </div>
  );
};

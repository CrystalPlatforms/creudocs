import type { HTMLAttributes, ReactNode } from 'react';
import './Bubble.css';

export interface BubbleProps extends HTMLAttributes<HTMLDivElement> {
  /** Bąbelek własny — w akcencie Creu, z ogonkiem po prawej. Domyślnie false. */
  own?: boolean;
  /** Treść bąbelka. */
  children?: ReactNode;
}

/** Bubble — sam bąbelek rozmowy, bez metadanych autora. */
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

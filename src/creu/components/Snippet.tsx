import type { HTMLAttributes, ReactNode } from 'react';
import './Snippet.css';

export interface SnippetProps extends HTMLAttributes<HTMLElement> {
  /** Fragment kodu wpleciony w tekst. */
  children: ReactNode;
}

/** Wtrącony kod w tekście — odpowiednik <code>. */
export function Snippet({
  className,
  children,
  ...rest
}: SnippetProps) {
  const classes = ['creu-snippet'];
  if (className) classes.push(className);

  return (
    <code className={classes.join(' ')} {...rest}>
      {children}
    </code>
  );
}

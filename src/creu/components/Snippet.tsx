// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes, ReactNode } from 'react';
import './Snippet.css';

export interface SnippetProps extends HTMLAttributes<HTMLElement> {
  /** Code fragment inline within text. */
  children: ReactNode;
}

/** Inline code within text — equivalent of <code>. */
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

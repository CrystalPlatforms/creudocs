// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes, ReactNode } from 'react';
import './Note.css';

export type NoteVariant = 'neutral' | 'accent' | 'destructive';

export interface NoteProps extends HTMLAttributes<HTMLDivElement> {
  /** Note color. Defaults to "neutral". */
  variant?: NoteVariant;
  /** Optional note heading. */
  title?: string;
  /** Note content. */
  children: ReactNode;
}

const variantClass: Record<NoteVariant, string> = {
  neutral: 'creu-note--neutral',
  accent: 'creu-note--accent',
  destructive: 'creu-note--destructive',
};

/** Note — a highlighted piece of text alongside document content. */
export function Note({
  variant = 'neutral',
  title,
  className,
  children,
  ...rest
}: NoteProps) {
  const classes = ['creu-note', variantClass[variant]];
  if (className) classes.push(className);

  return (
    <div role="note" className={classes.join(' ')} {...rest}>
      {title ? <div className="creu-note__title">{title}</div> : null}
      <div className="creu-note__body">{children}</div>
    </div>
  );
}

import type { HTMLAttributes, ReactNode } from 'react';
import './Note.css';

export type NoteVariant = 'neutral' | 'accent' | 'destructive';

export interface NoteProps extends HTMLAttributes<HTMLDivElement> {
  /** Kolor notki. Domyślnie "neutral". */
  variant?: NoteVariant;
  /** Opcjonalny nagłówek notki. */
  title?: string;
  /** Treść notki. */
  children: ReactNode;
}

const variantClass: Record<NoteVariant, string> = {
  neutral: 'creu-note--neutral',
  accent: 'creu-note--accent',
  destructive: 'creu-note--destructive',
};

/** Notka — wyróżniony fragment tekstu obok treści dokumentu. */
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

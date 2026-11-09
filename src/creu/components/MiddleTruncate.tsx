import type { HTMLAttributes } from 'react';
import './MiddleTruncate.css';

export interface MiddleTruncateProps extends HTMLAttributes<HTMLSpanElement> {
  /** Tekst do skrócenia — ścieżki, identyfikatory, długie wartości. */
  children: string;
  /** Łączna liczba widocznych znaków razem z wielokropkiem. Domyślnie 24. */
  length?: number;
}

/** Skraca długi tekst w środku: początek + "…" + koniec.
    Pełna wartość siedzi w atrybucie title (podpowiedź na hover). */
export function MiddleTruncate({
  children,
  length = 24,
  className,
  title,
  ...rest
}: MiddleTruncateProps) {
  let display = children;
  if (children.length > length) {
    const visible = Math.max(length - 1, 1);
    const head = Math.ceil(visible / 2);
    const tail = visible - head;
    display = tail > 0
      ? `${children.slice(0, head)}…${children.slice(-tail)}`
      : `${children.slice(0, head)}…`;
  }

  const classes = ['creu-middle-truncate'];
  if (className) classes.push(className);

  return (
    <span className={classes.join(' ')} title={title ?? children} {...rest}>
      {display}
    </span>
  );
}

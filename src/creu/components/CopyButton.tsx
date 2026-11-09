import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { IconButton } from './IconButton';
import type { IconButtonShape, IconButtonSize, IconButtonVariant } from './IconButton';
import './CopyButton.css';

export interface CopyButtonProps {
  /** Tekst trafiający do schowka. */
  value: string;
  /** Ikona stanu spoczynkowego. Bez niej przycisk pokazuje napis "Copy". */
  children?: ReactNode;
  /** Ikona po skopiowaniu (zwykle "ptaszek"). Bez niej napis "Copied". */
  copiedChildren?: ReactNode;
  /** Dostępna nazwa. Domyślnie "Copy to clipboard". */
  label?: string;
  /** Dostępna nazwa po skopiowaniu. Domyślnie "Copied". */
  copiedLabel?: string;
  /** Ile ms trzyma się stan skopiowany. Domyślnie 2000. */
  duration?: number;
  /** Styl i geometria przejmowane z Icon Button. */
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  shape?: IconButtonShape;
  className?: string;
}

/** Przycisk kopiowania do schowka — dymek potwierdzenia po skopiowaniu. */
export function CopyButton({
  value,
  children,
  copiedChildren,
  label = 'Copy to clipboard',
  copiedLabel = 'Copied',
  duration = 2000,
  variant = 'bordered',
  size = 'md',
  shape = 'square',
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const copy = () => {
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), duration);
    }).catch(() => {
      // Brak dostępu do schowka (np. niezabezpieczony kontekst) — brak stanu copied.
    });
  };

  const classes = ['creu-copy-button'];
  if (className) classes.push(className);

  return (
    <span className={classes.join(' ')}>
      <IconButton
        label={copied ? copiedLabel : label}
        variant={variant}
        size={size}
        shape={shape}
        onClick={copy}
        aria-live="polite"
      >
        {copied ? (copiedChildren ?? 'Copied') : (children ?? 'Copy')}
      </IconButton>
    </span>
  );
}

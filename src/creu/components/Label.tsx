import type { LabelHTMLAttributes, ReactNode } from 'react';
import { Typography } from './Typography';
import type { TypographyFamily, TypographyTone } from './Typography';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Kolor etykiety. Domyślnie "default" (dziedziczy). */
  tone?: TypographyTone;
  /** Rodzaj czcionki. Domyślnie "sans". */
  family?: TypographyFamily;
  /** Ucina jedną linię wielokropkiem. */
  truncate?: boolean;
  /** Etykieta pola. */
  children?: ReactNode;
}

/** Etykieta pola formularza — alias na Typography (label, sm, waga 500). */
export function Label({
  tone,
  family,
  truncate,
  className,
  ...rest
}: LabelProps) {
  const classes = ['creu-label'];
  if (className) classes.push(className);

  return (
    <Typography
      as="label"
      size="sm"
      weight={500}
      tone={tone}
      family={family}
      truncate={truncate}
      className={classes.join(' ')}
      {...rest}
    />
  );
}

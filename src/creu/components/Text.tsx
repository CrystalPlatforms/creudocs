import { Typography } from './Typography';
import type { TypographyProps } from './Typography';

export interface TextProps extends Omit<TypographyProps, 'as'> {
  /** Treść akapitu. */
  children?: TypographyProps['children'];
}

/** Tekst akapitowy — alias na Typography (element p, rozmiar md). */
export function Text({ className, ...rest }: TextProps) {
  const classes = className ? `creu-text ${className}` : 'creu-text';

  return (
    <Typography as="p" className={classes} {...rest} />
  );
}

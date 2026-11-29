import { Typography } from './Typography';
import type { TypographyProps } from './Typography';

export interface TextProps extends Omit<TypographyProps, 'as'> {
  /** Paragraph content. */
  children?: TypographyProps['children'];
}

/** Paragraph text — alias for Typography (p element, md size). */
export function Text({ className, ...rest }: TextProps) {
  const classes = className ? `creu-text ${className}` : 'creu-text';

  return (
    <Typography as="p" className={classes} {...rest} />
  );
}

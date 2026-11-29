import { Typography } from './Typography';
import type { TypographyProps } from './Typography';

export interface DescriptionProps extends Omit<TypographyProps, 'as' | 'size' | 'tone'> {
  /** Helper text. */
  children?: TypographyProps['children'];
}

/** Helper text under a label — an alias for Typography (p, sm, muted). */
export function Description({ className, ...rest }: DescriptionProps) {
  const classes = className ? `creu-description ${className}` : 'creu-description';

  return (
    <Typography as="p" size="sm" tone="muted" className={classes} {...rest} />
  );
}

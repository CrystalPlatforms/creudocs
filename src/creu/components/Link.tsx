import { forwardRef } from 'react';
import type { AnchorHTMLAttributes } from 'react';
import './Link.css';

export type LinkVariant = 'accent' | 'quiet';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Adres docelowy. */
  href: string;
  /** Styl linku. Domyślnie "accent" (zieleń Creu). */
  variant?: LinkVariant;
  /** Otwiera w nowej karcie i dokłada rel="noreferrer noopener". */
  external?: boolean;
}

const variantClass: Record<LinkVariant, string> = {
  accent: 'creu-link--accent',
  quiet: 'creu-link--quiet',
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  {
    href,
    variant = 'accent',
    external = false,
    className,
    children,
    rel,
    target,
    ...rest
  },
  ref,
) {
  const classes = ['creu-link', variantClass[variant]];
  if (className) classes.push(className);

  return (
    <a
      ref={ref}
      className={classes.join(' ')}
      href={href}
      target={external ? '_blank' : target}
      rel={external ? 'noreferrer noopener' : rel}
      {...rest}
    >
      {children}
    </a>
  );
});

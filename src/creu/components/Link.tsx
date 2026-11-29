// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { AnchorHTMLAttributes } from 'react';
import './Link.css';

export type LinkVariant = 'accent' | 'quiet';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Target URL. */
  href: string;
  /** Link style. Defaults to "accent" (Creu green). */
  variant?: LinkVariant;
  /** Opens in a new tab and adds rel="noreferrer noopener". */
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

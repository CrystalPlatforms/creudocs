// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Typography } from './Typography';
import './Book.css';

export interface BookProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Entry title. */
  title: string;
  /** Short description below the title. */
  description?: string;
  /** Optional icon at the start (ReactNode from the app's icon set). */
  leading?: ReactNode;
  /** Entry target URL. */
  href: string;
}

/** Documentation entry card — a link to a chapter with a title and description. */
export const Book = forwardRef<HTMLAnchorElement, BookProps>(function Book(
  {
    title,
    description,
    leading,
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = ['creu-book'];
  if (className) classes.push(className);

  return (
    <a ref={ref} className={classes.join(' ')} {...rest}>
      {leading ? <span className="creu-book__leading" aria-hidden="true">{leading}</span> : null}
      <span className="creu-book__body">
        <Typography as="span" size="lg" weight={500} className="creu-book__title">
          {title}
        </Typography>
        {description ? (
          <Typography as="span" size="sm" tone="muted" className="creu-book__description">
            {description}
          </Typography>
        ) : null}
        {children}
      </span>
    </a>
  );
});

import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Typography } from './Typography';
import './Book.css';

export interface BookProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Tytuł pozycji. */
  title: string;
  /** Krótki opis pod tytułem. */
  description?: string;
  /** Opcjonalna ikona na początku (ReactNode z zestawu aplikacji). */
  leading?: ReactNode;
  /** Adres docelowy wpisy. */
  href: string;
}

/** Karta wpisu dokumentacji — link do rozdziału z tytułem i opisem. */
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

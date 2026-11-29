import { createContext, forwardRef, useContext, useId } from 'react';
import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { HitArea } from './hitarea';
import { Image } from './Image';
import type { ImageFit } from './Image';
import './Card.css';

/** Id elementu tytułu karty — CardHeader nakłada je na tytuł, a obszar kliknięcia czyta nazwę stamtąd. */
const CardTitleContext = createContext<string | null>(null);

export type CardVariant = 'bordered' | 'raised' | 'inset' | 'plain';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** Wygląd powierzchni. Domyślnie "bordered". */
  variant?: CardVariant;
  /** Odstęp w nagłówku, treści i stopce. Domyślnie "md". */
  padding?: CardPadding;
  /** Podświetla kartę po najechaniu (obramowanie), bez akcji kliknięcia. */
  hoverable?: boolean;
  /** Adres — cała karta staje się linkiem (niewidoczny obszar kliknięcia). */
  href?: string;
  /** Klik — cała karta staje się klikalna (niewidoczny obszar kliknięcia). */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Nazwa klikalnego obszaru, gdy karta nie ma CardHeader. Domyślnie "Open". */
  actionLabel?: string;
  /** Wyłącza klikalną kartę. */
  disabled?: boolean;
}

/**
 * Card — bazowa powierzchnia na nagłówek, media, treść i stopkę
 * (CardHeader, CardMedia, CardBody, CardFooter jako dzieci).
 * Klikalna karta zostaje zwykłym divem z rozciągniętym, niewidocznym przyciskiem /
 * linkiem, więc w środku mogą być inne przyciski i linki. Nazwa klikalnego obszaru
 * pochodzi z tytułu w CardHeader (aria-labelledby), a bez niego z actionLabel.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    variant = 'bordered',
    padding = 'md',
    hoverable = false,
    href,
    onClick,
    actionLabel = 'Open',
    disabled = false,
    className,
    children,
    ...rest
  },
  ref,
) {
  const titleId = useId();
  const clickable = href != null || onClick != null;
  const interactive = clickable || hoverable;

  const classes = ['creu-card', `creu-card--${variant}`, `creu-card--pad-${padding}`];
  if (interactive) classes.push('creu-card--hoverable');
  if (clickable) classes.push('creu-card--clickable');
  if (clickable && disabled) classes.push('creu-card--disabled');
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} {...rest}>
      <CardTitleContext.Provider value={titleId}>
        {clickable ? (
          <HitArea
            href={href}
            onClick={onClick}
            disabled={disabled}
            labelledBy={titleId}
            label={actionLabel}
          />
        ) : null}
        {children}
      </CardTitleContext.Provider>
    </div>
  );
});

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Tytuł karty. */
  title: ReactNode;
  /** Opis pod tytułem. */
  description?: ReactNode;
  /** Element przed tytułem, np. ikona lub avatar. */
  leading?: ReactNode;
  /** Slot po prawej stronie, np. przyciski albo menu. */
  trailing?: ReactNode;
  /** Element tytułu — dobierz poziom do hierarchii strony. Domyślnie "h3". */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span';
}

/** Nagłówek karty — opcjonalny leading, tytuł z opisem, slot akcji. */
export const CardHeader = forwardRef<HTMLElement, CardHeaderProps>(function CardHeader(
  { title, description, leading, trailing, titleAs: Title = 'h3', className, ...rest },
  ref,
) {
  // Id z Card — klikalny obszar karty czyta stąd swoją nazwę (aria-labelledby).
  const titleId = useContext(CardTitleContext);
  const classes = ['creu-card__header'];
  if (className) classes.push(className);

  return (
    <header ref={ref} className={classes.join(' ')} {...rest}>
      {leading != null ? <span className="creu-card__leading">{leading}</span> : null}
      <div className="creu-card__heading">
        <Title id={titleId ?? undefined} className="creu-card__title">{title}</Title>
        {description != null ? <div className="creu-card__description">{description}</div> : null}
      </div>
      {trailing != null ? <div className="creu-card__trailing">{trailing}</div> : null}
    </header>
  );
});

export interface CardMediaProps extends HTMLAttributes<HTMLDivElement> {
  /** Obrazek wypełniający pas media. */
  src?: string;
  /** Tekst alternatywny obrazka. Domyślnie pusty (dekoracyjny). */
  alt?: string;
  /** Własna treść zamiast obrazka, np. AspectRatio z czymkolwiek. */
  children?: ReactNode;
  /** Wysokość pasa — liczba px lub jednostka CSS. Domyślnie 160. */
  height?: number | string;
  /** Dopasowanie obrazka. Domyślnie "cover". */
  fit?: ImageFit;
}

/** Media karty — pas obrazka u góry lub u dołu (zależnie od kolejności dzieci). */
export const CardMedia = forwardRef<HTMLDivElement, CardMediaProps>(function CardMedia(
  { src, alt = '', children, height = 160, fit = 'cover', className, style, ...rest },
  ref,
) {
  const classes = ['creu-card__media'];
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} style={{ height, ...style }} {...rest}>
      {src != null ? (
        <Image src={src} alt={alt} fit={fit} height="100%" radius="none" />
      ) : (
        children
      )}
    </div>
  );
});

export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  /** Treść karty. */
  children?: ReactNode;
}

/** Treść karty — rozciąga się na wolne miejsce. */
export const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(function CardBody(
  { className, children, ...rest },
  ref,
) {
  const classes = ['creu-card__body'];
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} {...rest}>
      {children}
    </div>
  );
});

export interface CardFooterProps extends HTMLAttributes<HTMLElement> {
  /** Wyrównanie akcji. Domyślnie "end". */
  justify?: 'start' | 'end' | 'between';
  /** Zwykle przyciski. */
  children?: ReactNode;
}

/** Stopka karty — wiersz akcji. */
export const CardFooter = forwardRef<HTMLElement, CardFooterProps>(function CardFooter(
  { justify = 'end', className, children, ...rest },
  ref,
) {
  const classes = ['creu-card__footer', `creu-card__footer--${justify}`];
  if (className) classes.push(className);

  return (
    <footer ref={ref} className={classes.join(' ')} {...rest}>
      {children}
    </footer>
  );
});

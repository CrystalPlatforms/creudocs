// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { createContext, forwardRef, useContext, useId } from 'react';
import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { HitArea } from './hitarea';
import { Image } from './Image';
import type { ImageFit } from './Image';
import './Card.css';

/** Id of the card title element — CardHeader applies it to the title, and the hit area reads its name from there. */
const CardTitleContext = createContext<string | null>(null);

export type CardVariant = 'bordered' | 'raised' | 'inset' | 'plain';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** Surface appearance. Defaults to "bordered". */
  variant?: CardVariant;
  /** Spacing in the header, body and footer. Defaults to "md". */
  padding?: CardPadding;
  /** Highlights the card on hover (outline), without a click action. */
  hoverable?: boolean;
  /** URL — the whole card becomes a link (invisible hit area). */
  href?: string;
  /** Click — the whole card becomes clickable (invisible hit area). */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Name for the hit area when the card has no CardHeader. Defaults to "Open". */
  actionLabel?: string;
  /** Disables a clickable card. */
  disabled?: boolean;
}

/**
 * Card — base surface for a header, media, body and footer
 * (CardHeader, CardMedia, CardBody, CardFooter as children).
 * A clickable card stays a plain div with a stretched, invisible button /
 * link inside, so other buttons and links can live within it. The hit area's
 * name comes from the CardHeader title (aria-labelledby), or from actionLabel otherwise.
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
  /** Card title. */
  title: ReactNode;
  /** Description under the title. */
  description?: ReactNode;
  /** Element before the title, e.g. an icon or avatar. */
  leading?: ReactNode;
  /** Slot on the right side, e.g. buttons or a menu. */
  trailing?: ReactNode;
  /** Title element — pick the level to match the page hierarchy. Defaults to "h3". */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span';
}

/** Card header — optional leading, title with description, action slot. */
export const CardHeader = forwardRef<HTMLElement, CardHeaderProps>(function CardHeader(
  { title, description, leading, trailing, titleAs: Title = 'h3', className, ...rest },
  ref,
) {
  // Id from Card — the card's hit area reads its name from here (aria-labelledby).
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
  /** Image filling the media band. */
  src?: string;
  /** Image alt text. Defaults to empty (decorative). */
  alt?: string;
  /** Custom content instead of an image, e.g. an AspectRatio with anything inside. */
  children?: ReactNode;
  /** Band height — a px number or a CSS unit. Defaults to 160. */
  height?: number | string;
  /** Image fit. Defaults to "cover". */
  fit?: ImageFit;
}

/** Card media — an image band at the top or bottom (depending on child order). */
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
  /** Card body content. */
  children?: ReactNode;
}

/** Card body — stretches to fill the remaining space. */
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
  /** Action alignment. Defaults to "end". */
  justify?: 'start' | 'end' | 'between';
  /** Usually buttons. */
  children?: ReactNode;
}

/** Card footer — a row of actions. */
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

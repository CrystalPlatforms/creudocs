import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './ProjectBanner.css';

/** Tło okładki, gdy nie podano własnego `cover`. */
export type ProjectBannerTone = 'neutral' | 'accent';

export interface ProjectBannerProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Nazwa projektu. */
  title: ReactNode;
  /** Opis pod nazwą. */
  description?: ReactNode;
  /** Wiersz metadanych pod opisem, np. Badge i tekst. */
  meta?: ReactNode;
  /** Akcje po prawej stronie, zwykle przyciski. */
  actions?: ReactNode;
  /** Avatar lub ikona na styku okładki i treści. */
  leading?: ReactNode;
  /** Własna warstwa okładki, np. Image albo gradient — wypełnia pas u góry. */
  cover?: ReactNode;
  /** Tło okładki bez `cover`. Domyślnie "neutral". */
  tone?: ProjectBannerTone;
  /** Wysokość okładki — liczba px lub jednostka CSS. Domyślnie 140 (96 px na wąskich ekranach). */
  coverHeight?: number | string;
  /** Element nazwy — dobierz poziom do hierarchii strony. Domyślnie "h3". */
  titleAs?: 'h1' | 'h2' | 'h3' | 'h4' | 'span';
}

/**
 * Project Banner — szeroki nagłówek projektu: okładka (kolor, gradient albo obrazek),
 * nazwa, opis, meta i akcje. Na wąskiej szerokości akcje zawijają się pod tekst.
 */
export const ProjectBanner = forwardRef<HTMLElement, ProjectBannerProps>(function ProjectBanner(
  {
    title,
    description,
    meta,
    actions,
    leading,
    cover,
    tone = 'neutral',
    coverHeight,
    titleAs: Title = 'h3',
    className,
    ...rest
  },
  ref,
) {
  const classes = ['creu-project-banner', `creu-project-banner--${tone}`];
  if (cover != null) classes.push('creu-project-banner--has-cover');
  if (className) classes.push(className);

  return (
    <header ref={ref} className={classes.join(' ')} {...rest}>
      {/* Wysokość tylko, gdy podana jawnie — domyślna pochodzi z CSS i zmniejsza się na wąskich ekranach. */}
      <div
        className="creu-project-banner__cover"
        style={coverHeight != null ? { height: coverHeight } : undefined}
      >
        {cover}
      </div>
      <div className="creu-project-banner__body">
        {leading != null ? <div className="creu-project-banner__leading">{leading}</div> : null}
        <div className="creu-project-banner__text">
          <Title className="creu-project-banner__title">{title}</Title>
          {description != null ? <p className="creu-project-banner__description">{description}</p> : null}
          {meta != null ? <div className="creu-project-banner__meta">{meta}</div> : null}
        </div>
        {actions != null ? <div className="creu-project-banner__actions">{actions}</div> : null}
      </div>
    </header>
  );
});

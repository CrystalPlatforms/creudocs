// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './ProjectBanner.css';

/** Cover background when no custom `cover` is given. */
export type ProjectBannerTone = 'neutral' | 'accent';

export interface ProjectBannerProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Project name. */
  title: ReactNode;
  /** Description below the name. */
  description?: ReactNode;
  /** Metadata row below the description, e.g. Badge and text. */
  meta?: ReactNode;
  /** Actions on the right, usually buttons. */
  actions?: ReactNode;
  /** Avatar or icon at the cover/content seam. */
  leading?: ReactNode;
  /** Custom cover layer, e.g. Image or a gradient — fills the band at the top. */
  cover?: ReactNode;
  /** Cover background when `cover` is absent. Defaults to "neutral". */
  tone?: ProjectBannerTone;
  /** Cover height — number in px or a CSS unit. Defaults to 140 (96 px on narrow screens). */
  coverHeight?: number | string;
  /** Heading element for the name — pick the level to match the page hierarchy. Defaults to "h3". */
  titleAs?: 'h1' | 'h2' | 'h3' | 'h4' | 'span';
}

/**
 * Project Banner — a wide project header: cover (color, gradient or image),
 * name, description, meta and actions. At narrow widths the actions wrap below the text.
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
      {/* Height only when given explicitly — the default comes from CSS and shrinks on narrow screens. */}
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

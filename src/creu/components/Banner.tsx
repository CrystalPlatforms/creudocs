// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from './IconButton';
import { IconAlertTriangle, IconCircleX, IconInfoCircle, IconX } from './icons';
import './Banner.css';

/** Banner kind — picks the color and default icon. */
export type BannerVariant = 'neutral' | 'info' | 'warning' | 'destructive';

const defaultIcons: Record<Exclude<BannerVariant, 'neutral'>, ReactNode> = {
  info: <IconInfoCircle size={18} />,
  warning: <IconAlertTriangle size={18} />,
  destructive: <IconCircleX size={18} />,
};

export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Banner kind. Defaults to "info". */
  variant?: BannerVariant;
  /** Banner heading. */
  title?: ReactNode;
  /** Banner body. */
  children?: ReactNode;
  /** Icon replaces the variant default. */
  icon?: ReactNode;
  /** Slot for an action on the right, e.g. a button. */
  action?: ReactNode;
  /** Shows a dismiss button; requires onDismiss. Defaults to false. */
  dismissible?: boolean;
  /** Called when the dismiss button is clicked. */
  onDismiss?: () => void;
}

/** Banner — wide announcement strip above the page content. */
export const Banner = function Banner({
  variant = 'info',
  title,
  children,
  icon,
  action,
  dismissible = false,
  onDismiss,
  className,
  ...rest
}: BannerProps) {
  const titleId = useId();
  const bodyId = useId();

  const role = variant === 'destructive' ? 'alert' : 'status';

  const classes = ['creu-banner', `creu-banner--${variant}`];
  if (className) classes.push(className);

  return (
    <div
      role={role}
      aria-labelledby={title != null ? titleId : undefined}
      aria-describedby={children != null ? bodyId : undefined}
      className={classes.join(' ')}
      {...rest}
    >
      {variant !== 'neutral' || icon != null ? (
        <span className="creu-banner__icon" aria-hidden>{icon ?? (variant !== 'neutral' ? defaultIcons[variant] : null)}</span>
      ) : null}
      <div className="creu-banner__content">
        {title != null ? (
          <span id={titleId} className="creu-banner__title">{title}</span>
        ) : null}
        {children != null ? (
          <div id={bodyId} className="creu-banner__body">{children}</div>
        ) : null}
      </div>
      {action != null ? <div className="creu-banner__action">{action}</div> : null}
      {dismissible && onDismiss ? (
        <IconButton size="sm" label="Dismiss" className="creu-banner__close" onClick={onDismiss}>
          <IconX size={16} />
        </IconButton>
      ) : null}
    </div>
  );
};

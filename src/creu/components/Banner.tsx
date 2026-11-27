import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from './IconButton';
import { IconAlertTriangle, IconCircleX, IconInfoCircle, IconX } from './icons';
import './Banner.css';

/** Rodzaj baneru — dobiera kolor i ikonę domyślną. */
export type BannerVariant = 'neutral' | 'info' | 'warning' | 'destructive';

const defaultIcons: Record<Exclude<BannerVariant, 'neutral'>, ReactNode> = {
  info: <IconInfoCircle size={18} />,
  warning: <IconAlertTriangle size={18} />,
  destructive: <IconCircleX size={18} />,
};

export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Rodzaj baneru. Domyślnie "info". */
  variant?: BannerVariant;
  /** Nagłówek baneru. */
  title?: ReactNode;
  /** Treść baneru. */
  children?: ReactNode;
  /** Ikona zastępuje domyślną dla wariantu. */
  icon?: ReactNode;
  /** Slot na akcję po prawej stronie, np. przycisk. */
  action?: ReactNode;
  /** Pokazuje przycisk zamknięcia; wymaga onDismiss. Domyślnie false. */
  dismissible?: boolean;
  /** Wywoływane po kliknięciu przycisku zamknięcia. */
  onDismiss?: () => void;
}

/** Banner — szeroki pasek ogłoszenia nad treścią strony. */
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

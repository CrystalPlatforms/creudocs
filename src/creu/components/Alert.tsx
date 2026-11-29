// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from './IconButton';
import { IconAlertTriangle, IconCircleCheck, IconCircleX, IconInfoCircle, IconX } from './icons';
import './Alert.css';

/** Message kind — picks the color and default icon. */
export type AlertVariant = 'info' | 'success' | 'warning' | 'destructive';

const defaultIcons: Record<AlertVariant, ReactNode> = {
  info: <IconInfoCircle size={18} />,
  success: <IconCircleCheck size={18} />,
  warning: <IconAlertTriangle size={18} />,
  destructive: <IconCircleX size={18} />,
};

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Message kind. Defaults to "info". */
  variant?: AlertVariant;
  /** Message heading. */
  title?: ReactNode;
  /** Message body. */
  children?: ReactNode;
  /** Icon replaces the variant default. */
  icon?: ReactNode;
  /** Shows a dismiss button; requires onDismiss. Defaults to false. */
  dismissible?: boolean;
  /** Called when the dismiss button is clicked. */
  onDismiss?: () => void;
}

/** Alert — status message in page content: confirmation, warning, error. */
export const Alert = function Alert({
  variant = 'info',
  title,
  children,
  icon,
  dismissible = false,
  onDismiss,
  className,
  ...rest
}: AlertProps) {
  const titleId = useId();
  const bodyId = useId();

  // Screen readers announce destructive messages right away; the rest politely.
  const role = variant === 'destructive' ? 'alert' : 'status';

  const classes = ['creu-alert', `creu-alert--${variant}`];
  if (className) classes.push(className);

  return (
    <div
      role={role}
      aria-labelledby={title != null ? titleId : undefined}
      aria-describedby={children != null ? bodyId : undefined}
      className={classes.join(' ')}
      {...rest}
    >
      <span className="creu-alert__icon" aria-hidden>{icon ?? defaultIcons[variant]}</span>
      <div className="creu-alert__content">
        {title != null ? (
          <span id={titleId} className="creu-alert__title">{title}</span>
        ) : null}
        {children != null ? (
          <div id={bodyId} className="creu-alert__body">{children}</div>
        ) : null}
      </div>
      {dismissible && onDismiss ? (
        <IconButton
          size="sm"
          label="Dismiss"
          className="creu-alert__close"
          onClick={onDismiss}
        >
          <IconX size={16} />
        </IconButton>
      ) : null}
    </div>
  );
};

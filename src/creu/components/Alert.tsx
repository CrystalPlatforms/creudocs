import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from './IconButton';
import { IconAlertTriangle, IconCircleCheck, IconCircleX, IconInfoCircle, IconX } from './icons';
import './Alert.css';

/** Rodzaj komunikatu — dobiera kolor i ikonę domyślną. */
export type AlertVariant = 'info' | 'success' | 'warning' | 'destructive';

const defaultIcons: Record<AlertVariant, ReactNode> = {
  info: <IconInfoCircle size={18} />,
  success: <IconCircleCheck size={18} />,
  warning: <IconAlertTriangle size={18} />,
  destructive: <IconCircleX size={18} />,
};

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Rodzaj komunikatu. Domyślnie "info". */
  variant?: AlertVariant;
  /** Nagłówek komunikatu. */
  title?: ReactNode;
  /** Treść komunikatu. */
  children?: ReactNode;
  /** Ikona zastępuje domyślną dla wariantu. */
  icon?: ReactNode;
  /** Pokazuje przycisk zamknięcia; wymaga onDismiss. Domyślnie false. */
  dismissible?: boolean;
  /** Wywoływane po kliknięciu przycisku zamknięcia. */
  onDismiss?: () => void;
}

/** Alert — komunikat stanu w treści strony: potwierdzenie, ostrzeżenie, błąd. */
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

  // Krytyczne komunikaty czytniki ekranu zgłaszają od razu; reszta uprzejmie.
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

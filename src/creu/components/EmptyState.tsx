import type { HTMLAttributes, ReactNode } from 'react';
import './EmptyState.css';

/** Wygląd stanu pustego — neutralny lub krytyczny (używany przez Error State). */
export type EmptyStateVariant = 'neutral' | 'destructive';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Ikona nad tytułem, zwykle z zestawu aplikacji. */
  icon?: ReactNode;
  /** Tytuł stanu. */
  title: ReactNode;
  /** Opis pod tytułem. */
  description?: ReactNode;
  /** Slot na akcję, zwykle przycisk. */
  action?: ReactNode;
  /** Wygląd. Domyślnie "neutral". */
  variant?: EmptyStateVariant;
  /** Rozmiar. Domyślnie "md". */
  size?: 'sm' | 'md';
}

/** Empty State — komunikat o braku treści z ikoną i akcją. */
export const EmptyState = function EmptyState({
  icon,
  title,
  description,
  action,
  variant = 'neutral',
  size = 'md',
  className,
  ...rest
}: EmptyStateProps) {
  const classes = ['creu-empty-state', `creu-empty-state--${variant}`, `creu-empty-state--${size}`];
  if (className) classes.push(className);

  return (
    <div className={classes.join(' ')} {...rest}>
      {icon != null ? <span className="creu-empty-state__icon" aria-hidden>{icon}</span> : null}
      <span className="creu-empty-state__title">{title}</span>
      {description != null ? (
        <span className="creu-empty-state__description">{description}</span>
      ) : null}
      {action != null ? <div className="creu-empty-state__action">{action}</div> : null}
    </div>
  );
};

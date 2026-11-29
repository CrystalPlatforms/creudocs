// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes, ReactNode } from 'react';
import './EmptyState.css';

/** Empty state appearance — neutral or destructive (used by Error State). */
export type EmptyStateVariant = 'neutral' | 'destructive';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Icon above the title, usually from the app's icon set. */
  icon?: ReactNode;
  /** State title. */
  title: ReactNode;
  /** Description under the title. */
  description?: ReactNode;
  /** Slot for an action, usually a button. */
  action?: ReactNode;
  /** Appearance. Defaults to "neutral". */
  variant?: EmptyStateVariant;
  /** Size. Defaults to "md". */
  size?: 'sm' | 'md';
}

/** Empty State — a no-content message with an icon and an action. */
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

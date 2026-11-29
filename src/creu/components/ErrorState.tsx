// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { ReactNode } from 'react';
import { EmptyState } from './EmptyState';
import { IconCircleX } from './icons';
import './EmptyState.css';

export interface ErrorStateProps {
  /** Icon above the title; defaults to an X inside a circle. */
  icon?: ReactNode;
  /** Error title. */
  title: ReactNode;
  /** Error description — ideally including the next step. */
  description?: ReactNode;
  /** Slot for an action, usually a "Try again" button. */
  action?: ReactNode;
  /** Size. Defaults to "md". */
  size?: 'sm' | 'md';
  /** Documentation class. */
  className?: string;
}

/** Error State — an error state; Empty State in its destructive variant. */
export const ErrorState = function ErrorState({
  icon,
  title,
  description,
  action,
  size = 'md',
  className,
}: ErrorStateProps) {
  return (
    <EmptyState
      variant="destructive"
      icon={icon ?? <IconCircleX size={20} />}
      title={title}
      description={description}
      action={action}
      size={size}
      className={className}
    />
  );
};

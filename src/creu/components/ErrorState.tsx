import type { ReactNode } from 'react';
import { EmptyState } from './EmptyState';
import { IconCircleX } from './icons';
import './EmptyState.css';

export interface ErrorStateProps {
  /** Ikona nad tytułem; domyślnie krzyżyk w kółku. */
  icon?: ReactNode;
  /** Tytuł błędu. */
  title: ReactNode;
  /** Opis błędu — najlepiej z następnym krokiem. */
  description?: ReactNode;
  /** Slot na akcję, zwykle przycisk "Try again". */
  action?: ReactNode;
  /** Rozmiar. Domyślnie "md". */
  size?: 'sm' | 'md';
  /** Klasa dokumentacji. */
  className?: string;
}

/** Error State — stan błędu; Empty State w krytycznym wariancie. */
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

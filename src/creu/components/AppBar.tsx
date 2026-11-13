import type { HTMLAttributes, ReactNode } from 'react';
import './AppBar.css';

export interface AppBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Zawartość po lewej, np. przycisk menu albo strzałka wstecz. */
  leading?: ReactNode;
  /** Tytuł aplikacji lub bieżącej sekcji. */
  title?: ReactNode;
  /** Zawartość po prawej, np. akcje i ikony. */
  actions?: ReactNode;
  /** Przykleja pasek do górnej krawędzi kontenera. */
  sticky?: boolean;
  className?: string;
}

/** Górny pasek aplikacji: leading — tytuł — actions. */
export const AppBar = function AppBar({
  leading,
  title,
  actions,
  sticky,
  className,
  children,
  ...rest
}: AppBarProps) {
  return (
    <header
      className={[
        'creu-appbar',
        sticky ? 'creu-appbar--sticky' : '',
        className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      {leading ? <div className="creu-appbar__leading">{leading}</div> : null}
      <div className="creu-appbar__title">{title ?? children}</div>
      {actions ? <div className="creu-appbar__actions">{actions}</div> : null}
    </header>
  );
};

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes, ReactNode } from 'react';
import './AppBar.css';

export interface AppBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Content on the left, e.g. a menu button or back arrow. */
  leading?: ReactNode;
  /** App or current section title. */
  title?: ReactNode;
  /** Content on the right, e.g. actions and icons. */
  actions?: ReactNode;
  /** Sticks the bar to the top edge of the container. */
  sticky?: boolean;
  className?: string;
}

/** Top app bar: leading — title — actions. */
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

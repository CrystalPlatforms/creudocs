// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './BottomNavigation.css';

/** A single bottom navigation item. */
export interface BottomNavItem {
  /** Unique item value. */
  value: string;
  /** Caption below the icon. */
  label: string;
  /** Item icon (required — bottom navigation is icon-based). */
  icon: ReactNode;
  /** Element in the icon corner, e.g. a notification count. */
  badge?: ReactNode;
  /** Disabled item. */
  disabled?: boolean;
}

export interface BottomNavigationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Navigation items — 3–5 recommended. */
  items: BottomNavItem[];
  /** Active item — controlled mode. */
  value?: string;
  /** Initially active item — uncontrolled mode. Defaults to the first one. */
  defaultValue?: string;
  /** Called when the active item changes. */
  onChange?: (value: string) => void;
  /** Sticks the bar to the bottom edge of the window. */
  fixed?: boolean;
  'aria-label'?: string;
  className?: string;
}

export const BottomNavigation = function BottomNavigation({
  items,
  value,
  defaultValue,
  onChange,
  fixed,
  'aria-label': ariaLabel,
  className,
  ...rest
}: BottomNavigationProps) {
  const [internalValue, setInternalValue] = useState(() => defaultValue ?? items[0]?.value ?? '');
  const activeValue = value ?? internalValue;

  const pick = (item: BottomNavItem) => {
    if (item.disabled || item.value === activeValue) return;
    if (value === undefined) setInternalValue(item.value);
    onChange?.(item.value);
  };

  return (
    <nav
      aria-label={ariaLabel}
      className={[
        'creu-bottom-nav',
        fixed ? 'creu-bottom-nav--fixed' : '',
        className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      {items.map((item) => {
        const active = item.value === activeValue;
        return (
          <button
            key={item.value}
            type="button"
            aria-current={active ? 'page' : undefined}
            disabled={item.disabled}
            className={[
              'creu-bottom-nav__item',
              active ? 'creu-bottom-nav__item--active' : '',
            ].filter(Boolean).join(' ')}
            onClick={() => pick(item)}
          >
            <span className="creu-bottom-nav__icon">
              {item.icon}
              {item.badge != null ? <span className="creu-bottom-nav__badge">{item.badge}</span> : null}
            </span>
            <span className="creu-bottom-nav__label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

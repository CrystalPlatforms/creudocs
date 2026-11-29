// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { Kbd } from './Kbd';
import './Menu.css';

/** One menu item. */
export interface MenuOption {
  /** Unique value passed to onSelect. */
  value: string;
  /** Item text. */
  label: string;
  /** Node shown before the text, e.g. an icon. */
  icon?: ReactNode;
  /** Keyboard shortcut shown on the right, e.g. "⌘S". */
  shortcut?: string;
  /** Destructive item — red text. */
  destructive?: boolean;
  /** Disables the item. */
  disabled?: boolean;
  /** Horizontal separator above this item. */
  divider?: boolean;
}

export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Menu items. */
  options: MenuOption[];
  /** Called after an item is selected. */
  onSelect?: (option: MenuOption) => void;
  /** Menu label for screen readers. */
  'aria-label'?: string;
  /** Moves focus to the first item after mounting (for menus opened programmatically). */
  autoFocus?: boolean;
  /** Called on Escape and Tab — where the parent closes the menu. */
  onRequestClose?: () => void;
  className?: string;
}

/** Vertical list of menu items — ready to drop into a popover, dropdown, or menubar. */
export const Menu = function Menu({
  options,
  onSelect,
  'aria-label': ariaLabel,
  autoFocus = false,
  onRequestClose,
  className,
  ...rest
}: MenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  // After mount, focus the first enabled item — used when opening from the keyboard.
  useEffect(() => {
    if (!autoFocus) return;
    const items = menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)');
    items?.[0]?.focus();
  }, [autoFocus]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)') ?? [],
    );
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[(current + 1) % items.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[(current - 1 + items.length) % items.length]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onRequestClose?.();
    } else if (event.key === 'Tab') {
      onRequestClose?.();
    }
  };

  const pick = (option: MenuOption) => {
    if (option.disabled) return;
    onSelect?.(option);
    onRequestClose?.();
  };

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label={ariaLabel}
      className={['creu-menu', className].filter(Boolean).join(' ')}
      onKeyDown={onKeyDown}
      {...rest}
    >
      {options.map((option) => {
        // An item can also be just a separator — empty label + divider.
        if (option.divider && !option.label) {
          return <div key={option.value} className="creu-menu__separator" role="separator" />;
        }
        return (
          <div key={option.value}>
            {option.divider ? <div className="creu-menu__separator" role="separator" /> : null}
            <button
              type="button"
              role="menuitem"
              className={[
                'creu-menu__item',
                option.destructive ? 'creu-menu__item--destructive' : '',
              ].filter(Boolean).join(' ')}
              disabled={option.disabled}
              tabIndex={-1}
              onClick={() => pick(option)}
            >
              {option.icon ? <span className="creu-menu__icon">{option.icon}</span> : null}
              <span className="creu-menu__item-label">{option.label}</span>
              {option.shortcut ? (
                <Kbd size="sm" className="creu-menu__shortcut">{option.shortcut}</Kbd>
              ) : null}
            </button>
          </div>
        );
      })}
    </div>
  );
};

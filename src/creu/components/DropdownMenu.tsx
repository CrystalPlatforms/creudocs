// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { Fragment, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import { IconChevronDown } from './icons';
import './DropdownMenu.css';

/** A single option in the dropdown menu. */
export interface DropdownMenuOption {
  /** Unique value passed to onSelect. */
  value: string;
  /** Menu option text. */
  label: string;
  /** Element before the text, e.g. an icon. */
  icon?: ReactNode;
  /** Destructive option — red text. */
  destructive?: boolean;
  /** Disables the menu option. */
  disabled?: boolean;
  /** Horizontal separator above this option. */
  divider?: boolean;
}

export interface DropdownMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick' | 'onSelect'> {
  /** Trigger style — same as Button. Defaults to "bordered". */
  variant?: ButtonVariant;
  /** Size. Defaults to "md"; overridden by ButtonGroup. */
  size?: ButtonSize;
  /** Dropdown menu options. */
  options: DropdownMenuOption[];
  /** Called after an option is picked from the menu. */
  onSelect?: (option: DropdownMenuOption) => void;
  /** Trigger text. */
  children?: ReactNode;
  /** Disables the trigger. */
  disabled?: boolean;
  /** Screen-reader label for the menu. Defaults to "Open menu". */
  menuLabel?: string;
  /** Menu alignment. Defaults to "start". */
  menuAlign?: 'start' | 'end';
}

const variantClass: Record<ButtonVariant, string> = {
  bordered: 'creu-dropdown--bordered',
  accent: 'creu-dropdown--accent',
  plain: 'creu-dropdown--plain',
  destructive: 'creu-dropdown--destructive',
};

const sizeClass: Record<ButtonSize, string> = {
  sm: 'creu-dropdown--sm',
  md: 'creu-dropdown--md',
  lg: 'creu-dropdown--lg',
};

export const DropdownMenu = function DropdownMenu({
  variant = 'bordered',
  size,
  options,
  onSelect,
  children,
  disabled,
  menuLabel = 'Open menu',
  menuAlign = 'start',
  className,
  ...rest
}: DropdownMenuProps) {
  // Size: own prop > group context > "md" — same as Button.
  const group = useContext(ButtonGroupContext);
  const resolvedSize = size ?? group.size ?? 'md';

  const rootRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const menuId = useId();

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) restoreFocusRef.current?.focus();
  }, []);

  // A click outside the component closes the menu.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // The menu opens downward; when there is no room below but room above, it flips up.
  useLayoutEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const root = rootRef.current;
    if (!menu || !root) return;
    const rootRect = root.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rootRect.bottom;
    const spaceAbove = rootRect.top;
    setDropUp(spaceBelow < menu.offsetHeight + 8 && spaceAbove > spaceBelow);
  }, [open]);

  const openMenu = (focus: 'first' | 'last') => {
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    setOpen(true);
    // Focus only once the menu is mounted.
    requestAnimationFrame(() => {
      const items = menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)');
      if (!items?.length) return;
      (focus === 'first' ? items[0] : items[items.length - 1]).focus();
    });
  };

  const toggle = () => (open ? close(false) : openMenu('first'));

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openMenu('first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      openMenu('last');
    }
  };

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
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
      close();
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  const pick = (option: DropdownMenuOption) => {
    if (option.disabled) return;
    onSelect?.(option);
    close();
  };

  const classes = ['creu-dropdown', variantClass[variant], sizeClass[resolvedSize]];
  if (open) classes.push('creu-dropdown--open');
  if (className) classes.push(className);

  const stopMenuMouseDown = (event: MouseEvent<HTMLDivElement>) => event.preventDefault();

  const menu = open ? (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-label={menuLabel}
      className={[
        'creu-dropdown__menu',
        `creu-dropdown__menu--${menuAlign}`,
        dropUp ? 'creu-dropdown__menu--top' : '',
      ].join(' ')}
      onKeyDown={onMenuKeyDown}
      onMouseDown={stopMenuMouseDown}
    >
      {options.map((option) => (
        <Fragment key={option.value}>
          {option.divider ? <div className="creu-dropdown__separator" role="separator" /> : null}
          <button
            type="button"
            role="menuitem"
            className={[
              'creu-dropdown__item',
              option.destructive ? 'creu-dropdown__item--destructive' : '',
            ].join(' ')}
            disabled={option.disabled}
            tabIndex={-1}
            onClick={() => pick(option)}
          >
            {option.icon ? <span className="creu-dropdown__icon">{option.icon}</span> : null}
            <span className="creu-dropdown__item-label">{option.label}</span>
          </button>
        </Fragment>
      ))}
    </div>
  ) : null;

  const chevron = <IconChevronDown size={14} className="creu-dropdown__chevron" />;

  return (
    <div ref={rootRef} className={classes.join(' ')} {...rest}>
      <button
        type="button"
        className="creu-dropdown__trigger"
        onClick={toggle}
        onKeyDown={onTriggerKeyDown}
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={children == null || children === false ? menuLabel : undefined}
      >
        <span className="creu-dropdown__label">{children}</span>
        {chevron}
      </button>
      {menu}
    </div>
  );
};

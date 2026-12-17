// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { Fragment, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ButtonGroupContext } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import { isOutsideMenu, stopModalClose, useFloatingMenu } from './floating';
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
  const menuId = useId();
  // The menu renders at <body> as position: fixed — it escapes clipping inside
  // modals and floats over the dialog (position comes from the trigger's rect).
  const { style: menuStyle, dropUp } = useFloatingMenu(open, rootRef, menuRef, { align: menuAlign });

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) restoreFocusRef.current?.focus();
  }, []);

  // A click outside the component and the portaled menu closes the menu.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (isOutsideMenu(event, rootRef, menuRef)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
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
      // The menu closes; the dialog behind it stays open.
      stopModalClose(event);
      close();
    } else if (event.key === 'Tab') {
      // Focus lives in the portaled menu (outside the dialog panel), so the default
      // Tab move would escape the modal — close and hand focus back to the trigger.
      event.preventDefault();
      stopModalClose(event);
      close();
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
        'creu-dropdown__menu--floating',
        `creu-dropdown__menu--${menuAlign}`,
        dropUp ? 'creu-dropdown__menu--top' : '',
      ].join(' ')}
      style={menuStyle ? { left: menuStyle.left, top: menuStyle.top, minWidth: menuStyle.minWidth } : undefined}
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
      {menu != null ? createPortal(menu, document.body) : null}
    </div>
  );
};

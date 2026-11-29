// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { Fragment, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, MouseEvent, MouseEventHandler, ReactNode } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import './SplitButton.css';

/** A single item in the Split Button dropdown menu. */
export interface SplitButtonOption {
  /** Unique value passed to onSelect. */
  value: string;
  /** Menu item text. */
  label: string;
  /** Element before the text, e.g. an icon. */
  icon?: ReactNode;
  /** Destructive item — red text. */
  destructive?: boolean;
  /** Disabled menu item. */
  disabled?: boolean;
  /** Horizontal separator above this item. */
  divider?: boolean;
}

export interface SplitButtonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick' | 'onSelect'> {
  /** Segment styling — same as Button. Defaults to "bordered". */
  variant?: ButtonVariant;
  /** Size. Defaults to "md"; overridden by ButtonGroup. */
  size?: ButtonSize;
  /** Dropdown menu items. */
  options: SplitButtonOption[];
  /** Called when a menu item is selected. */
  onSelect?: (option: SplitButtonOption) => void;
  /** Main segment action. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Disables both segments. */
  disabled?: boolean;
  /** Element before the main action text, e.g. an icon. */
  leading?: ReactNode;
  /** Shows a spinner on the main action and blocks clicks. */
  loading?: boolean;
  /** Menu label for screen readers. Defaults to "More options". */
  menuLabel?: string;
  /** Menu alignment. Defaults to "start". */
  menuAlign?: 'start' | 'end';
}

const variantClass: Record<ButtonVariant, string> = {
  bordered: 'creu-split-button--bordered',
  accent: 'creu-split-button--accent',
  plain: 'creu-split-button--plain',
  destructive: 'creu-split-button--destructive',
};

const sizeClass: Record<ButtonSize, string> = {
  sm: 'creu-split-button--sm',
  md: 'creu-split-button--md',
  lg: 'creu-split-button--lg',
};

export const SplitButton = function SplitButton({
  variant = 'bordered',
  size,
  options,
  onSelect,
  onClick,
  leading,
  loading = false,
  menuLabel = 'More options',
  menuAlign = 'start',
  disabled,
  className,
  children,
  ...rest
}: SplitButtonProps) {
  // Size: own prop > group context > "md" — same as Button.
  const group = useContext(ButtonGroupContext);
  const resolvedSize = size ?? group.size ?? 'md';

  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const menuId = useId();

  // The menu opens downward; when there is no room below but there is above, it opens upward.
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

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) toggleRef.current?.focus();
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

  const openMenu = (focus: 'first' | 'last') => {
    setOpen(true);
    // Focus only after the menu is mounted.
    requestAnimationFrame(() => {
      const items = menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)');
      if (!items?.length) return;
      (focus === 'first' ? items[0] : items[items.length - 1]).focus();
    });
  };

  const onToggleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openMenu('first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      openMenu('last');
    }
  };

  const onMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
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

  const pick = (option: SplitButtonOption) => {
    if (option.disabled) return;
    onSelect?.(option);
    close();
  };

  const classes = ['creu-split-button', variantClass[variant], sizeClass[resolvedSize]];
  if (open) classes.push('creu-split-button--open');
  if (className) classes.push(className);

  const onToggleClick = () => (open ? close(false) : openMenu('first'));

  const stopMenuMouseDown = (event: MouseEvent<HTMLDivElement>) => event.preventDefault();

  return (
    <div ref={rootRef} className={classes.join(' ')} {...rest}>
      <button
        type="button"
        className="creu-split-button__action"
        onClick={onClick}
        disabled={disabled || loading}
        data-loading={loading || undefined}
        aria-busy={loading || undefined}
      >
        {loading ? (
          <span className="creu-split-button__loader" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </span>
        ) : null}
        {!loading && leading ? <span className="creu-split-button__icon">{leading}</span> : null}
        {children != null && children !== false ? (
          <span className="creu-split-button__label">{children}</span>
        ) : null}
      </button>
      <span className="creu-split-button__divider" aria-hidden="true" />
      <button
        ref={toggleRef}
        type="button"
        className="creu-split-button__toggle"
        onClick={onToggleClick}
        onKeyDown={onToggleKeyDown}
        disabled={disabled || loading}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={menuLabel}
      >
        <svg
          className="creu-split-button__chevron"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>
      {open ? (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={menuLabel}
          className={[
            'creu-split-button__menu',
            `creu-split-button__menu--${menuAlign}`,
            dropUp ? 'creu-split-button__menu--top' : '',
          ].join(' ')}
          onKeyDown={onMenuKeyDown}
          onMouseDown={stopMenuMouseDown}
        >
          {options.map((option) => (
            <Fragment key={option.value}>
              {option.divider ? <div className="creu-split-button__separator" role="separator" /> : null}
              <button
                type="button"
                role="menuitem"
                className={[
                  'creu-split-button__item',
                  option.destructive ? 'creu-split-button__item--destructive' : '',
                ].join(' ')}
                disabled={option.disabled}
                tabIndex={-1}
                onClick={() => pick(option)}
              >
                {option.icon ? <span className="creu-split-button__icon">{option.icon}</span> : null}
                <span className="creu-split-button__item-label">{option.label}</span>
              </button>
            </Fragment>
          ))}
        </div>
      ) : null}
    </div>
  );
};

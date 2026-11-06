import { Fragment, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import './DropdownMenu.css';

/** Jedna pozycja w menu rozwijanym. */
export interface DropdownMenuOption {
  /** Unikalna wartość przekazywana do onSelect. */
  value: string;
  /** Tekst pozycji menu. */
  label: string;
  /** Element przed tekstem, np. ikona. */
  icon?: ReactNode;
  /** Pozycja krytyczna — czerwony tekst. */
  destructive?: boolean;
  /** Wyłączona pozycja menu. */
  disabled?: boolean;
  /** Poziomy separator nad tą pozycją. */
  divider?: boolean;
}

export interface DropdownMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick' | 'onSelect'> {
  /** Styl wyzwalacza — jak w Button. Domyślnie "bordered". */
  variant?: ButtonVariant;
  /** Rozmiar. Domyślnie "md"; nadpisywany przez ButtonGroup. */
  size?: ButtonSize;
  /** Pozycje menu rozwijanego. */
  options: DropdownMenuOption[];
  /** Wywoływane po wybraniu pozycji z menu. */
  onSelect?: (option: DropdownMenuOption) => void;
  /** Tekst wyzwalacza. */
  children?: ReactNode;
  /** Wyłącza wyzwalacz. */
  disabled?: boolean;
  /** Etykieta menu dla czytników ekranu. Domyślnie "Open menu". */
  menuLabel?: string;
  /** Wyrównanie menu. Domyślnie "start". */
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
  // Rozmiar: własny props > kontekst grupy > "md" — jak w Button.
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

  // Klik poza komponentem zamyka menu.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // Menu otwiera się w dół; gdy brakuje miejsca pod spodem, a jest nad — w górę.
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
    // Focus dopiero po zamontowaniu menu.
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

  const chevron = (
    <svg
      className="creu-dropdown__chevron"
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
  );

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

import { useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, MouseEvent, MouseEventHandler, ReactNode } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import './SplitButton.css';

/** Jedna pozycja w menu rozwijanym Split Buttona. */
export interface SplitButtonOption {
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
}

export interface SplitButtonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick' | 'onSelect'> {
  /** Styl segmentów — jak w Button. Domyślnie "bordered". */
  variant?: ButtonVariant;
  /** Rozmiar. Domyślnie "md"; nadpisywany przez ButtonGroup. */
  size?: ButtonSize;
  /** Pozycje menu rozwijanego. */
  options: SplitButtonOption[];
  /** Wywoływane po wybraniu pozycji z menu. */
  onSelect?: (option: SplitButtonOption) => void;
  /** Akcja głównego segmentu. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Wyłącza oba segmenty. */
  disabled?: boolean;
  /** Element przed tekstem akcji głównej, np. ikona. */
  leading?: ReactNode;
  /** Pokazuje spinner na akcji głównej i blokuje kliknięcia. */
  loading?: boolean;
  /** Etykieta menu dla czytników ekranu. Domyślnie "More options". */
  menuLabel?: string;
  /** Wyrównanie menu. Domyślnie "start". */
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
  // Rozmiar: własny props > kontekst grupy > "md" — jak w Button.
  const group = useContext(ButtonGroupContext);
  const resolvedSize = size ?? group.size ?? 'md';

  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const menuId = useId();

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

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) toggleRef.current?.focus();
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

  const openMenu = (focus: 'first' | 'last') => {
    setOpen(true);
    // Focus dopiero po zamontowaniu menu.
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
            <button
              key={option.value}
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
          ))}
        </div>
      ) : null}
    </div>
  );
};

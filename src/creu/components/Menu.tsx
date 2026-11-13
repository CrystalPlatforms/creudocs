import { useEffect, useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { Kbd } from './Kbd';
import './Menu.css';

/** Jedna pozycja menu. */
export interface MenuOption {
  /** Unikalna wartość przekazywana do onSelect. */
  value: string;
  /** Tekst pozycji. */
  label: string;
  /** Element przed tekstem, np. ikona. */
  icon?: ReactNode;
  /** Skrót klawiszowy wyświetlany po prawej, np. "⌘S". */
  shortcut?: string;
  /** Pozycja krytyczna — czerwony tekst. */
  destructive?: boolean;
  /** Wyłączona pozycja. */
  disabled?: boolean;
  /** Poziomy separator nad tą pozycją. */
  divider?: boolean;
}

export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Pozycje menu. */
  options: MenuOption[];
  /** Wywoływane po wybraniu pozycji. */
  onSelect?: (option: MenuOption) => void;
  /** Etykieta menu dla czytników ekranu. */
  'aria-label'?: string;
  /** Przenosi fokus na pierwszą pozycję po zamontowaniu (menu otwierane programowo). */
  autoFocus?: boolean;
  /** Wywoływane przy Escape i Tab — miejsce na zamknięcie menu przez rodzica. */
  onRequestClose?: () => void;
  className?: string;
}

/** Pionowa lista pozycji menu — gotowa do wklejenia w popover, dropdown czy menubar. */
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

  // Po zamontowaniu fokus na pierwszą włączoną pozycję — używane przy otwieraniu z klawiatury.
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
        // Pozycja sama w sobie może być tylko separatorem — pusta etykieta + divider.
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

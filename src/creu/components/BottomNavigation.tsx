import { useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './BottomNavigation.css';

/** Jeden element dolnej nawigacji. */
export interface BottomNavItem {
  /** Unikalna wartość elementu. */
  value: string;
  /** Podpis pod ikoną. */
  label: string;
  /** Ikona elementu (wymagana — dolna nawigacja jest ikonowa). */
  icon: ReactNode;
  /** Element w rogu ikony, np. liczba powiadomień. */
  badge?: ReactNode;
  /** Wyłączony element. */
  disabled?: boolean;
}

export interface BottomNavigationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Elementy nawigacji — zalecane 3–5. */
  items: BottomNavItem[];
  /** Aktywny element — tryb kontrolowany. */
  value?: string;
  /** Aktywny element na start — tryb niekontrolowany. Domyślnie pierwszy. */
  defaultValue?: string;
  /** Wywoływane po zmianie aktywnego elementu. */
  onChange?: (value: string) => void;
  /** Przykleja pasek do dolnej krawędzi okna. */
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

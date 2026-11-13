import { useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './NavigationMenu.css';

/** Jeden element nawigacji. */
export interface NavMenuItem {
  /** Unikalna wartość elementu. */
  value: string;
  /** Tekst elementu. */
  label: string;
  /** Element przed tekstem, np. ikona. */
  icon?: ReactNode;
  /** Element po prawej stronie, np. licznik. */
  badge?: ReactNode;
  /** Wyłączony element. */
  disabled?: boolean;
}

/** Sekcja nawigacji z opcjonalnym nagłówkiem. */
export interface NavMenuSection {
  /** Nagłówek sekcji. */
  label?: string;
  /** Elementy sekcji. */
  items: NavMenuItem[];
}

export interface NavigationMenuProps extends Omit<HTMLAttributes<HTMLElement>, 'onSelect'> {
  /** Sekcje nawigacji. */
  sections?: NavMenuSection[];
  /** Skrót: elementy bez nagłówka sekcji (alternatywa dla sections). */
  items?: NavMenuItem[];
  /** Aktywny element — tryb kontrolowany. */
  activeValue?: string;
  /** Aktywny element na start — tryb niekontrolowany. */
  defaultActiveValue?: string;
  /** Wywoływane po kliknięciu elementu. */
  onSelect?: (item: NavMenuItem) => void;
  'aria-label'?: string;
  className?: string;
}

export const NavigationMenu = function NavigationMenu({
  sections,
  items,
  activeValue,
  defaultActiveValue,
  onSelect,
  'aria-label': ariaLabel,
  className,
  ...rest
}: NavigationMenuProps) {
  const [internalActive, setInternalActive] = useState(() => defaultActiveValue ?? '');
  const active = activeValue ?? internalActive;

  const resolvedSections: NavMenuSection[] =
    sections ?? (items ? [{ items }] : []);

  const pick = (item: NavMenuItem) => {
    if (item.disabled) return;
    if (activeValue === undefined) setInternalActive(item.value);
    onSelect?.(item);
  };

  return (
    <nav
      aria-label={ariaLabel}
      className={['creu-nav-menu', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {resolvedSections.map((section, sectionIndex) => (
        <div key={section.label ?? sectionIndex} className="creu-nav-menu__section">
          {section.label ? <div className="creu-nav-menu__heading">{section.label}</div> : null}
          <ul className="creu-nav-menu__list">
            {section.items.map((item) => {
              const isActive = item.value === active;
              return (
                <li key={item.value}>
                  <button
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    disabled={item.disabled}
                    className={[
                      'creu-nav-menu__item',
                      isActive ? 'creu-nav-menu__item--active' : '',
                    ].filter(Boolean).join(' ')}
                    onClick={() => pick(item)}
                  >
                    {item.icon ? <span className="creu-nav-menu__icon">{item.icon}</span> : null}
                    <span className="creu-nav-menu__label">{item.label}</span>
                    {item.badge != null ? (
                      <span className="creu-nav-menu__badge">{item.badge}</span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
};

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './NavigationMenu.css';

/** One navigation item. */
export interface NavMenuItem {
  /** Unique item value. */
  value: string;
  /** Item text. */
  label: string;
  /** Node shown before the text, e.g. an icon. */
  icon?: ReactNode;
  /** Node on the right, e.g. a counter. */
  badge?: ReactNode;
  /** Disables the item. */
  disabled?: boolean;
}

/** Navigation section with an optional heading. */
export interface NavMenuSection {
  /** Section heading. */
  label?: string;
  /** Section items. */
  items: NavMenuItem[];
}

export interface NavigationMenuProps extends Omit<HTMLAttributes<HTMLElement>, 'onSelect'> {
  /** Navigation sections. */
  sections?: NavMenuSection[];
  /** Shorthand: items without a section heading (alternative to sections). */
  items?: NavMenuItem[];
  /** Active item — controlled mode. */
  activeValue?: string;
  /** Initial active item — uncontrolled mode. */
  defaultActiveValue?: string;
  /** Called after an item is clicked. */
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

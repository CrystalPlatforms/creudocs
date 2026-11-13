import { useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconPanel } from './icons';
import './Sidebar.css';

/** Jeden element nawigacji bocznej. */
export interface SidebarItem {
  /** Unikalna wartość elementu. */
  value: string;
  /** Tekst elementu (ukrywany w trybie zwiniętym — zostaje ikona). */
  label: string;
  /** Element przed tekstem, np. ikona. */
  icon?: ReactNode;
  /** Element po prawej, np. licznik; ukrywany w trybie zwiniętym. */
  badge?: ReactNode;
  /** Wyłączony element. */
  disabled?: boolean;
}

/** Sekcja nawigacji z opcjonalnym nagłówkiem. */
export interface SidebarSection {
  /** Nagłówek sekcji. */
  label?: string;
  /** Elementy sekcji. */
  items: SidebarItem[];
}

export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, 'onSelect'> {
  /** Sekcje nawigacji. */
  sections?: SidebarSection[];
  /** Skrót: elementy bez nagłówka sekcji (alternatywa dla sections). */
  items?: SidebarItem[];
  /** Zawartość nagłówka, np. logo aplikacji. */
  header?: ReactNode;
  /** Zawartość stopki, np. profil użytkownika. */
  footer?: ReactNode;
  /** Aktywny element — tryb kontrolowany. */
  activeValue?: string;
  /** Aktywny element na start — tryb niekontrolowany. */
  defaultActiveValue?: string;
  /** Wywoływane po kliknięciu elementu. */
  onSelect?: (item: SidebarItem) => void;
  /** Zwija pasek do samej kolumny ikon — tryb kontrolowany. */
  collapsed?: boolean;
  /** Stan zwinięcia na start — tryb niekontrolowany. */
  defaultCollapsed?: boolean;
  /** Wywoływane po zwinięciu/rozwinięciu. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Pokazuje przycisk zwijania w nagłówku. */
  collapsible?: boolean;
  'aria-label'?: string;
  className?: string;
}

export const Sidebar = function Sidebar({
  sections,
  items,
  header,
  footer,
  activeValue,
  defaultActiveValue,
  onSelect,
  collapsed,
  defaultCollapsed,
  onCollapsedChange,
  collapsible = false,
  'aria-label': ariaLabel,
  className,
  ...rest
}: SidebarProps) {
  const [internalActive, setInternalActive] = useState(() => defaultActiveValue ?? '');
  const [internalCollapsed, setInternalCollapsed] = useState(() => defaultCollapsed ?? false);

  const active = activeValue ?? internalActive;
  const isCollapsed = collapsed ?? internalCollapsed;
  const showHeaderRow = header != null || collapsible;

  const resolvedSections: SidebarSection[] = sections ?? (items ? [{ items }] : []);

  const pick = (item: SidebarItem) => {
    if (item.disabled) return;
    if (activeValue === undefined) setInternalActive(item.value);
    onSelect?.(item);
  };

  const toggleCollapsed = () => {
    if (collapsed === undefined) setInternalCollapsed((current) => !current);
    onCollapsedChange?.(!isCollapsed);
  };

  return (
    <aside
      aria-label={ariaLabel}
      className={[
        'creu-sidebar',
        isCollapsed ? 'creu-sidebar--collapsed' : '',
        className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      {showHeaderRow ? (
        <div className="creu-sidebar__header">
          {!isCollapsed && header != null ? <div className="creu-sidebar__brand">{header}</div> : null}
          {collapsible ? (
            <button
              type="button"
              className="creu-sidebar__toggle"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!isCollapsed}
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={toggleCollapsed}
            >
              <IconPanel size={16} />
            </button>
          ) : null}
        </div>
      ) : null}

      <nav className="creu-sidebar__navigation">
        {resolvedSections.map((section, sectionIndex) => (
          <div key={section.label ?? sectionIndex} className="creu-sidebar__section">
            {section.label && !isCollapsed ? (
              <div className="creu-sidebar__heading">{section.label}</div>
            ) : null}
            <ul className="creu-sidebar__list">
              {section.items.map((item) => {
                const isActive = item.value === active;
                return (
                  <li key={item.value}>
                    <button
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      disabled={item.disabled}
                      title={isCollapsed ? item.label : undefined}
                      className={[
                        'creu-sidebar__item',
                        isActive ? 'creu-sidebar__item--active' : '',
                      ].filter(Boolean).join(' ')}
                      onClick={() => pick(item)}
                    >
                      {item.icon ? <span className="creu-sidebar__icon">{item.icon}</span> : null}
                      {!isCollapsed ? (
                        <>
                          <span className="creu-sidebar__label">{item.label}</span>
                          {item.badge != null ? (
                            <span className="creu-sidebar__badge">{item.badge}</span>
                          ) : null}
                        </>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {footer != null && !isCollapsed ? <div className="creu-sidebar__footer">{footer}</div> : null}
    </aside>
  );
};

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconPanel } from './icons';
import './Sidebar.css';

/** A single sidebar navigation item. */
export interface SidebarItem {
  /** Unique item value. */
  value: string;
  /** Item text (hidden when collapsed — the icon remains). */
  label: string;
  /** Element before the text, e.g. an icon. */
  icon?: ReactNode;
  /** Element on the right, e.g. a count; hidden when collapsed. */
  badge?: ReactNode;
  /** Disabled item. */
  disabled?: boolean;
}

/** Navigation section with an optional heading. */
export interface SidebarSection {
  /** Section heading. */
  label?: string;
  /** Section items. */
  items: SidebarItem[];
}

export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, 'onSelect'> {
  /** Navigation sections. */
  sections?: SidebarSection[];
  /** Shortcut: items without a section heading (alternative to sections). */
  items?: SidebarItem[];
  /** Header content, e.g. the app logo. */
  header?: ReactNode;
  /** Footer content, e.g. the user profile. */
  footer?: ReactNode;
  /** Active item — controlled mode. */
  activeValue?: string;
  /** Initially active item — uncontrolled mode. */
  defaultActiveValue?: string;
  /** Called when an item is clicked. */
  onSelect?: (item: SidebarItem) => void;
  /** Collapses the bar to an icon-only column — controlled mode. */
  collapsed?: boolean;
  /** Initial collapsed state — uncontrolled mode. */
  defaultCollapsed?: boolean;
  /** Called after collapse/expand. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Shows a collapse button in the header. */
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

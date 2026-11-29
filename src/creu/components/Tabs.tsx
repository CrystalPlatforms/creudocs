// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { createContext, useContext, useId, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import './Tabs.css';

/** A single tab. */
export interface TabItem {
  /** Unique value of the tab and its matching panel. */
  value: string;
  /** Tab text. */
  label: string;
  /** Element before the text, e.g. an icon. */
  icon?: ReactNode;
  /** Disabled tab. */
  disabled?: boolean;
}

interface TabsContextValue {
  idBase: string;
  activeValue: string;
  setValue: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Set of tabs. */
  items: TabItem[];
  /** Active tab — controlled mode. */
  value?: string;
  /** Initial active tab — uncontrolled mode. Defaults to the first tab. */
  defaultValue?: string;
  /** Called when the active tab changes. */
  onValueChange?: (value: string) => void;
  /** Size. Defaults to "md". */
  size?: 'sm' | 'md';
  /** Label for the tab list, for screen readers. */
  'aria-label'?: string;
  /** Panels — TabsContent as a child of Tabs. */
  children?: ReactNode;
}

export const Tabs = function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  size = 'md',
  'aria-label': ariaLabel,
  className,
  children,
  ...rest
}: TabsProps) {
  const [internalValue, setInternalValue] = useState(
    () => defaultValue ?? items.find((item) => !item.disabled)?.value ?? '',
  );
  const activeValue = value ?? internalValue;
  const idBase = useId();

  const setValue = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  const enabledItems = items.filter((item) => !item.disabled);

  const onListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = enabledItems.findIndex((item) => item.value === activeValue);
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (current + 1) % enabledItems.length;
    else if (event.key === 'ArrowLeft') nextIndex = (current - 1 + enabledItems.length) % enabledItems.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = enabledItems.length - 1;
    if (nextIndex == null) return;
    event.preventDefault();
    const next = enabledItems[nextIndex];
    if (!next) return;
    setValue(next.value);
    document.getElementById(`${idBase}-tab-${next.value}`)?.focus();
  };

  return (
    <TabsContext.Provider value={{ idBase, activeValue, setValue }}>
      <div className={['creu-tabs', className].filter(Boolean).join(' ')} {...rest}>
        <div
          role="tablist"
          aria-label={ariaLabel}
          aria-orientation="horizontal"
          onKeyDown={onListKeyDown}
          className={[
            'creu-tabs__list',
            `creu-tabs__list--${size}`,
          ].filter(Boolean).join(' ')}
        >
          {items.map((item) => {
            const active = item.value === activeValue;
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                id={`${idBase}-tab-${item.value}`}
                aria-selected={active}
                aria-controls={`${idBase}-panel-${item.value}`}
                tabIndex={active ? 0 : -1}
                disabled={item.disabled}
                className={[
                  'creu-tabs__tab',
                  `creu-tabs__tab--${size}`,
                  active ? 'creu-tabs__tab--active' : '',
                ].filter(Boolean).join(' ')}
                onClick={() => setValue(item.value)}
              >
                {item.icon ? <span className="creu-tabs__icon">{item.icon}</span> : null}
                <span className="creu-tabs__label">{item.label}</span>
              </button>
            );
          })}
        </div>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Value of the tab this panel belongs to. */
  value: string;
  children?: ReactNode;
}

/** Tab panel — use as a child of Tabs; visible only for the active tab. */
export const TabsContent = function TabsContent({
  value,
  className,
  children,
  ...rest
}: TabsContentProps) {
  const tabs = useContext(TabsContext);
  const active = tabs?.activeValue === value;
  return (
    <div
      role="tabpanel"
      id={tabs ? `${tabs.idBase}-panel-${value}` : undefined}
      aria-labelledby={tabs ? `${tabs.idBase}-tab-${value}` : undefined}
      hidden={!active}
      className={['creu-tabs__panel', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
};

import { createContext, useContext, useId, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import './Tabs.css';

/** Jeden tab. */
export interface TabItem {
  /** Unikalna wartość taba i odpowiadającego mu panelu. */
  value: string;
  /** Tekst taba. */
  label: string;
  /** Element przed tekstem, np. ikona. */
  icon?: ReactNode;
  /** Wyłączony tab. */
  disabled?: boolean;
}

interface TabsContextValue {
  idBase: string;
  activeValue: string;
  setValue: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Zestaw tabów. */
  items: TabItem[];
  /** Aktywny tab — tryb kontrolowany. */
  value?: string;
  /** Aktywny tab na start — tryb niekontrolowany. Domyślnie pierwszy. */
  defaultValue?: string;
  /** Wywoływane po zmianie aktywnego taba. */
  onValueChange?: (value: string) => void;
  /** Rozmiar. Domyślnie "md". */
  size?: 'sm' | 'md';
  /** Etykieta listy tabów dla czytników ekranu. */
  'aria-label'?: string;
  /** Panele — TabsContent jako dziecko Tabs. */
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
  /** Wartość taba, z którym ten panel jest powiązany. */
  value: string;
  children?: ReactNode;
}

/** Panel tabów — używaj jako dziecka Tabs; widoczny tylko dla aktywnego taba. */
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

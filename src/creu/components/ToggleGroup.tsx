import { createContext, forwardRef, useContext, useState } from 'react';
import type { HTMLAttributes } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize } from './Button';
import './ToggleGroup.css';

export type ToggleGroupType = 'single' | 'multiple';

interface ToggleGroupContextValue {
  size?: ButtonSize;
  /** Kolor stanu wciśniętego propagowany Toggle'om wewnątrz grupy. */
  tone?: 'accent' | 'neutral';
  isPressed: (value: string) => boolean;
  toggle: (value: string) => void;
}

export const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

export interface ToggleGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** "single" — jeden wciśnięty; "multiple" — dowolna liczba. Domyślnie "single". */
  type?: ToggleGroupType;
  /** Wciśnięte pozycje — tryb kontrolowany. */
  value?: string | string[];
  /** Wciśnięte pozycje na start — tryb niekontrolowany. */
  defaultValue?: string | string[];
  /** Wywoływane po każdej zmianie (typ zgodny z value/defaultValue). */
  onValueChange?: (value: string | string[]) => void;
  /** Rozmiar przekazywany Toggle'om wewnątrz grupy. */
  size?: ButtonSize;
  /** Kolor stanu wciśniętego przekazywany Toggle'om (można nadpisać per Toggle). */
  tone?: 'accent' | 'neutral';
}

export const ToggleGroup = forwardRef<HTMLDivElement, ToggleGroupProps>(function ToggleGroup(
  { type = 'single', value, defaultValue, onValueChange, size, tone, className, children, ...rest },
  ref,
) {
  const buttonGroup = useContext(ButtonGroupContext);
  const resolvedSize = size ?? buttonGroup.size;

  const [internalValue, setInternalValue] = useState<string | string[]>(
    defaultValue ?? (type === 'multiple' ? [] : ''),
  );

  const current = value ?? internalValue;

  const isPressed = (item: string) =>
    type === 'multiple'
      ? (current as string[]).includes(item)
      : (current as string) === item;

  const toggle = (item: string) => {
    let next: string | string[];
    if (type === 'multiple') {
      const list = current as string[];
      next = list.includes(item) ? list.filter((v) => v !== item) : [...list, item];
    } else {
      next = (current as string) === item ? '' : item;
    }
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  const classes = ['creu-toggle-group'];
  if (className) classes.push(className);

  return (
    <div ref={ref} role="group" className={classes.join(' ')} {...rest}>
      <ToggleGroupContext.Provider value={{ size: resolvedSize, tone, isPressed, toggle }}>
        {children}
      </ToggleGroupContext.Provider>
    </div>
  );
});

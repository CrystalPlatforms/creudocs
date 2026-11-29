// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { createContext, forwardRef, useContext, useState } from 'react';
import type { HTMLAttributes } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize } from './Button';
import './ToggleGroup.css';

export type ToggleGroupType = 'single' | 'multiple';

interface ToggleGroupContextValue {
  size?: ButtonSize;
  /** Pressed-state color propagated to the Toggles inside the group. */
  tone?: 'accent' | 'neutral';
  isPressed: (value: string) => boolean;
  toggle: (value: string) => void;
}

export const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

export interface ToggleGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** "single" — one pressed at a time; "multiple" — any number. Defaults to "single". */
  type?: ToggleGroupType;
  /** Pressed items — controlled mode. */
  value?: string | string[];
  /** Initially pressed items — uncontrolled mode. */
  defaultValue?: string | string[];
  /** Called on every change (type matches value/defaultValue). */
  onValueChange?: (value: string | string[]) => void;
  /** Size passed down to the Toggles inside the group. */
  size?: ButtonSize;
  /** Pressed-state color passed to the Toggles (can be overridden per Toggle). */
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

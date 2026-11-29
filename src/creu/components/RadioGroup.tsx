// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { createContext, forwardRef, useId, useContext, useState } from 'react';
import type { HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';
import './RadioGroup.css';

export type RadioSize = 'sm' | 'md';
export type RadioOrientation = 'vertical' | 'horizontal';

interface RadioGroupContextValue {
  /** Shared name for the native radios — arrow-key navigation for free. */
  name: string;
  /** Currently selected value. */
  value: string | null;
  /** Changes the selection from the group. */
  setValue: (value: string) => void;
  /** Size passed to Radio components inside the group. */
  size: RadioSize;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

const sizeClass: Record<RadioSize, string> = {
  sm: 'creu-radio--sm',
  md: 'creu-radio--md',
};

export interface RadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Selected value — controlled mode. */
  value?: string;
  /** Initial value — uncontrolled mode. */
  defaultValue?: string;
  /** Called after the selection changes. */
  onValueChange?: (value: string) => void;
  /** Size. Defaults to "md". */
  size?: RadioSize;
  /** Direction of the option layout. Defaults to "vertical". */
  orientation?: RadioOrientation;
  /** Group label for screen readers. */
  'aria-label'?: string;
  /** Options — usually Radio. */
  children?: ReactNode;
}

/** Radio group — keeps the selection in one place and hands it to Radio components via context.
 *  Options share a native name, so arrow keys switch them with no extra JS. */
export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  { value, defaultValue, onValueChange, size = 'md', orientation = 'vertical', className, children, ...rest },
  ref,
) {
  const autoName = useId();
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue ?? null);

  const controlled = value !== undefined;
  const current = controlled ? value : internalValue;

  return (
    <div
      ref={ref}
      role="radiogroup"
      className={[
        'creu-radio-group',
        orientation === 'horizontal' ? 'creu-radio-group--horizontal' : '',
        className ?? '',
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <RadioGroupContext.Provider
        value={{
          name: autoName,
          value: current,
          setValue: (next) => {
            if (!controlled) setInternalValue(next);
            onValueChange?.(next);
          },
          size,
        }}
      >
        {children}
      </RadioGroupContext.Provider>
    </div>
  );
});

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'checked'> {
  /** Option value — unique within the group. */
  value: string;
  /** Option label. */
  children?: ReactNode;
}

/** A single option — requires a RadioGroup parent. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, disabled, className, children, ...rest },
  ref,
) {
  const group = useContext(RadioGroupContext);

  const classes = [
    'creu-radio',
    sizeClass[group?.size ?? 'md'],
    className ?? '',
  ].filter(Boolean).join(' ');

  return (
    <label className={classes} data-disabled={disabled || undefined}>
      <input
        ref={ref}
        type="radio"
        name={group?.name}
        className="creu-radio__input"
        checked={group ? group.value === value : undefined}
        disabled={disabled}
        onChange={() => group?.setValue(value)}
        {...rest}
      />
      <span className="creu-radio__circle" aria-hidden="true">
        <span className="creu-radio__dot" />
      </span>
      {children != null && children !== false ? (
        <span className="creu-radio__text">{children}</span>
      ) : null}
    </label>
  );
});

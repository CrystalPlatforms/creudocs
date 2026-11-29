// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { createContext, forwardRef, useContext, useId, useState } from 'react';
import type { HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';
import './Choicebox.css';

export type ChoiceboxType = 'single' | 'multiple';
export type ChoiceboxSize = 'sm' | 'md';
export type ChoiceboxOrientation = 'vertical' | 'horizontal';

interface ChoiceboxContextValue {
  type: ChoiceboxType;
  name: string;
  isSelected: (value: string) => boolean;
  toggle: (value: string) => void;
  size: ChoiceboxSize;
  disabled: boolean;
}

const ChoiceboxContext = createContext<ChoiceboxContextValue | null>(null);

const sizeClass: Record<ChoiceboxSize, string> = {
  sm: 'creu-choicebox--sm',
  md: 'creu-choicebox--md',
};

export interface ChoiceboxGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** "single" — one card; "multiple" — any number. Defaults to "single". */
  type?: ChoiceboxType;
  /** Selected values — controlled mode (string for single, string[] for multiple). */
  value?: string | string[];
  /** Initial selected values — uncontrolled mode. */
  defaultValue?: string | string[];
  /** Called after a change (type matches value/defaultValue). */
  onValueChange?: (value: string | string[]) => void;
  /** Size. Defaults to "md". */
  size?: ChoiceboxSize;
  /** Layout direction of the cards. Defaults to "vertical". */
  orientation?: ChoiceboxOrientation;
  /** Disables all cards in the group. */
  disabled?: boolean;
  /** The cards — usually Choicebox. */
  children?: ReactNode;
}

/** Group of selectable cards — like a RadioGroup, but as larger cards
 *  with a title and description. Native radio/checkbox inputs underneath. */
export const ChoiceboxGroup = forwardRef<HTMLDivElement, ChoiceboxGroupProps>(function ChoiceboxGroup(
  { type = 'single', value, defaultValue, onValueChange, size = 'md', orientation = 'vertical', disabled = false, className, children, ...rest },
  ref,
) {
  const autoName = useId();
  const [internalValue, setInternalValue] = useState<string | string[]>(
    defaultValue ?? (type === 'multiple' ? [] : ''),
  );

  const current = value !== undefined ? value : internalValue;
  const isSelected = (item: string) =>
    type === 'multiple'
      ? (current as string[]).includes(item)
      : (current as string) === item;

  const toggle = (item: string) => {
    let next: string | string[];
    if (type === 'multiple') {
      const list = current as string[];
      next = list.includes(item) ? list.filter((value) => value !== item) : [...list, item];
    } else {
      next = item;
    }
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  return (
    <div
      ref={ref}
      role={type === 'single' ? 'radiogroup' : 'group'}
      className={[
        'creu-choicebox-group',
        orientation === 'horizontal' ? 'creu-choicebox-group--horizontal' : '',
        className ?? '',
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <ChoiceboxContext.Provider value={{ type, name: autoName, isSelected, toggle, size, disabled }}>
        {children}
      </ChoiceboxContext.Provider>
    </div>
  );
});

export interface ChoiceboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'checked' | 'title'> {
  /** Card value — unique within the group. */
  value: string;
  /** Card title. */
  title: ReactNode;
  /** Description under the title. */
  description?: ReactNode;
  /** Disables the card. */
  disabled?: boolean;
}

/** A single choice card — requires a ChoiceboxGroup parent. */
export const Choicebox = forwardRef<HTMLInputElement, ChoiceboxProps>(function Choicebox(
  { value, title, description, disabled, className, ...rest },
  ref,
) {
  const group = useContext(ChoiceboxContext);
  const size = group?.size ?? 'md';
  const isSelected = group?.isSelected(value) ?? false;
  const isDisabled = group?.disabled === true || disabled === true;

  const classes = [
    'creu-choicebox',
    sizeClass[size],
    isSelected ? 'creu-choicebox--selected' : '',
    className ?? '',
  ].filter(Boolean).join(' ');

  return (
    <label className={classes} data-disabled={isDisabled || undefined}>
      <input
        ref={ref}
        type={group?.type === 'multiple' ? 'checkbox' : 'radio'}
        name={group?.name}
        className="creu-choicebox__input"
        checked={group ? isSelected : undefined}
        disabled={isDisabled}
        onChange={() => group?.toggle(value)}
        {...rest}
      />
      <span className="creu-choicebox__indicator" aria-hidden="true">
        <span className="creu-choicebox__mark" />
      </span>
      <span className="creu-choicebox__content">
        <span className="creu-choicebox__title">{title}</span>
        {description ? <span className="creu-choicebox__description">{description}</span> : null}
      </span>
    </label>
  );
});

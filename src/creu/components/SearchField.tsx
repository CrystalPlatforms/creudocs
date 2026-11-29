// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useRef, useState } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { Input } from './Input';
import type { InputSize } from './Input';
import { InputGroup } from './InputGroup';
import { IconSearch, IconX } from './icons';

export interface SearchFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onChange' | 'type'> {
  /** Value — controlled mode. */
  value?: string;
  /** Initial value — uncontrolled mode. */
  defaultValue?: string;
  /** Called on every change (typing or clearing). */
  onValueChange?: (value: string) => void;
  /** Size. Defaults to "md". */
  size?: InputSize;
  /** Error state. */
  invalid?: boolean;
  /** Custom icon instead of the default magnifier (e.g. from the app's icon set). */
  icon?: ReactNode;
  /** Called when the clear button is clicked (in addition to onValueChange("")). */
  onClear?: () => void;
  /** Placeholder text. */
  placeholder?: string;
}

/** Search field — a group with a magnifier up front and a clear cross at the back,
 *  which appears only once there is something to clear. The default magnifier and
 *  clear icons come from the library's internal icon set (./icons). */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  {
    value,
    defaultValue = '',
    onValueChange,
    size = 'md',
    invalid,
    icon,
    onClear,
    placeholder = 'Search',
    disabled,
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const current = value !== undefined ? value : internalValue;
  const inputRef = useRef<HTMLInputElement | null>(null);

  const classes = ['creu-search-field'];
  if (className) classes.push(className);

  const setRefs = (node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  const commit = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  return (
    <InputGroup size={size} invalid={invalid} className={classes.join(' ')} leading={icon ?? <IconSearch size={16} />}>
      <Input
        ref={setRefs}
        type="text"
        enterKeyHint="search"
        value={current}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(event) => commit(event.target.value)}
        {...rest}
      />
      {current ? (
        <button
          type="button"
          className="creu-input-group__action"
          aria-label="Clear search"
          disabled={disabled}
          onClick={() => {
            commit('');
            onClear?.();
            inputRef.current?.focus();
          }}
        >
          <IconX size={12} />
        </button>
      ) : null}
    </InputGroup>
  );
});

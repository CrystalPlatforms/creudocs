// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import type { InputHTMLAttributes, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Input } from './Input';
import type { InputSize } from './Input';
import { isOutsideMenu, stopModalClose, useFloatingMenu } from './floating';
import { IconCheck } from './icons';
import './Combobox.css';

/** A single suggestion option. */
export interface ComboboxOption {
  /** Unique value. */
  value: string;
  /** Option text. */
  label: string;
  /** Element before the text, e.g. an icon. */
  icon?: ReactNode;
  /** Disabled option. */
  disabled?: boolean;
}

export interface ComboboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onChange'> {
  /** Options to choose from — filtered as you type. */
  options: ComboboxOption[];
  /** Selected value — controlled mode. `null` = empty. */
  value?: string | null;
  /** Initial value — uncontrolled mode. */
  defaultValue?: string | null;
  /** Called after a selection or when the field is cleared. */
  onValueChange?: (value: string | null) => void;
  /** Size. Defaults to "md". */
  size?: InputSize;
  /** Error state. */
  invalid?: boolean;
  /** Disables the field. */
  disabled?: boolean;
  /** Text shown when nothing matches. Defaults to "No matches". */
  emptyMessage?: string;
  /** Label for screen readers. */
  'aria-label'?: string;
}

const checkIcon = <IconCheck size={14} />;

/** Combobox — an Input with a list of suggestions filtered as you type.
 *  The value can only be an option from the list; Enter picks the highlighted one,
 *  Esc closes the list, Backspace to empty clears the selection. */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox(
  {
    options,
    value,
    defaultValue = null,
    onValueChange,
    size = 'md',
    invalid,
    disabled,
    emptyMessage = 'No matches',
    placeholder = 'Type to search…',
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue);
  const [query, setQuery] = useState(() => options.find((option) => option.value === defaultValue)?.label ?? '');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  // The list renders at <body> as position: fixed — it escapes clipping inside
  // modals and floats over the dialog (position comes from the field's rect).
  const { style: listStyle, dropUp } = useFloatingMenu(open, wrapperRef, listRef);

  const controlled = value !== undefined;
  const current = controlled ? value : internalValue;
  const selectedOption = options.find((option) => option.value === current) ?? null;

  const commit = (next: string | null, nextLabel: string) => {
    // The field text is a view of the selection — we update it regardless of
    // whether the value is controlled.
    setQuery(nextLabel);
    if (!controlled) setInternalValue(next);
    onValueChange?.(next);
  };

  const close = () => {
    setOpen(false);
    setActiveIndex(-1);
    // Abandon the half-typed text — back to the selected option's label.
    setQuery(selectedOption?.label ?? '');
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (isOutsideMenu(event, wrapperRef, listRef)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open || activeIndex < 0) return;
    listRef.current
      ?.querySelector(`[data-option-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  const normalizedQuery = query.trim().toLowerCase();
  const matches = query === (selectedOption?.label ?? '')
    ? options
    : options.filter((option) => option.label.toLowerCase().includes(normalizedQuery));

  const openList = (startIndex = -1) => {
    setActiveIndex(startIndex >= 0 ? startIndex : matches.findIndex((option) => !option.disabled));
    setOpen(true);
  };

  const moveActive = (step: 1 | -1) => {
    setActiveIndex((currentActive) => {
      let next = currentActive;
      for (let i = 0; i < matches.length; i += 1) {
        next = (next + step + matches.length) % matches.length;
        if (!matches[next]?.disabled) return next;
      }
      return currentActive;
    });
  };

  const pick = (option: ComboboxOption) => {
    if (option.disabled) return;
    commit(option.value, option.label);
    setOpen(false);
    setActiveIndex(-1);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        openList();
      }
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveActive(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveActive(-1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (activeIndex >= 0) pick(matches[activeIndex]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      // The list closes; the dialog behind it stays open.
      stopModalClose(event);
      close();
    } else if (event.key === 'Tab') {
      close();
    }
  };

  const classes = ['creu-combobox'];
  if (className) classes.push(className);

  return (
    <div ref={wrapperRef} className={classes.join(' ')} data-invalid={invalid || undefined}>
      <Input
        ref={ref}
        size={size}
        value={query}
        placeholder={placeholder}
        disabled={disabled}
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && activeIndex >= 0 ? `${listId}-opt-${activeIndex}` : undefined}
        aria-autocomplete="list"
        onChange={(event) => {
          const next = event.target.value;
          setQuery(next);
          if (next === '') {
            commit(null, '');
            setOpen(false);
            setActiveIndex(-1);
            return;
          }
          const filtered = options.filter((option) => option.label.toLowerCase().includes(next.trim().toLowerCase()));
          openList(filtered.findIndex((option) => option.value === current));
        }}
        onKeyDown={onKeyDown}
        onFocus={() => {
          if (!open && options.length > 0) openList();
        }}
        {...rest}
      />
      {open ? createPortal(
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={rest['aria-label']}
          className={[
            'creu-combobox__list',
            'creu-combobox__list--floating',
            dropUp ? 'creu-combobox__list--top' : '',
          ].join(' ')}
          style={listStyle ? { left: listStyle.left, top: listStyle.top, minWidth: listStyle.minWidth } : undefined}
        >
          {matches.length === 0 ? (
            <div className="creu-combobox__empty">{emptyMessage}</div>
          ) : (
            matches.map((option, index) => (
              <div
                key={option.value}
                id={`${listId}-opt-${index}`}
                role="option"
                data-option-index={index}
                aria-selected={option.value === current}
                aria-disabled={option.disabled || undefined}
                className={[
                  'creu-combobox__option',
                  index === activeIndex ? 'creu-combobox__option--active' : '',
                  option.disabled ? 'creu-combobox__option--disabled' : '',
                ].join(' ')}
                onPointerEnter={() => !option.disabled && setActiveIndex(index)}
                onClick={() => pick(option)}
              >
                {option.icon ? <span className="creu-combobox__icon">{option.icon}</span> : null}
                <span className="creu-combobox__option-label">{option.label}</span>
                {option.value === current ? <span className="creu-combobox__check">{checkIcon}</span> : null}
              </div>
            ))
          )}
        </div>,
        document.body,
      ) : null}
    </div>
  );
});

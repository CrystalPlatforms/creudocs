// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import type { InputHTMLAttributes, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Input } from './Input';
import type { InputSize } from './Input';
import { isOutsideMenu, stopModalClose, useFloatingMenu } from './floating';
import './Combobox.css';

export interface AutocompleteProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onChange' | 'type'> {
  /** Suggestions — any text can also be kept as typed. */
  options: string[];
  /** Typed text — controlled mode. */
  value?: string;
  /** Initial text — uncontrolled mode. */
  defaultValue?: string;
  /** Called on every text change (including picking a suggestion). */
  onValueChange?: (value: string) => void;
  /** Size. Defaults to "md". */
  size?: InputSize;
  /** Error state. */
  invalid?: boolean;
  /** Disables the field. */
  disabled?: boolean;
  /** Maximum number of suggestions. Defaults to 8. */
  maxSuggestions?: number;
  /** Label for screen readers. */
  'aria-label'?: string;
}

/** Autocomplete — free text input with suggestions below.
 *  A match highlights the matched fragment; Enter picks the highlighted
 *  suggestion, but custom text always stays. */
export const Autocomplete = forwardRef<HTMLInputElement, AutocompleteProps>(function Autocomplete(
  {
    options,
    value,
    defaultValue = '',
    onValueChange,
    size = 'md',
    invalid,
    disabled,
    maxSuggestions = 8,
    placeholder = 'Start typing…',
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  // The list renders at <body> as position: fixed — it escapes clipping inside
  // modals and floats over the dialog (position comes from the field's rect).
  const { style: listStyle, dropUp } = useFloatingMenu(open, wrapperRef, listRef);

  const current = value !== undefined ? value : internalValue;

  const commit = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  const close = () => {
    setOpen(false);
    setActiveIndex(-1);
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (isOutsideMenu(event, wrapperRef, listRef)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open || activeIndex < 0) return;
    listRef.current
      ?.querySelector(`[data-option-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  const normalized = current.trim().toLowerCase();
  const suggestions = normalized === ''
    ? []
    : options
        .filter((option) => option.toLowerCase().includes(normalized) && option.toLowerCase() !== normalized)
        .slice(0, maxSuggestions);

  const pick = (suggestion: string) => {
    commit(suggestion);
    close();
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!open) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((currentActive) => Math.min(currentActive + 1, suggestions.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((currentActive) => Math.max(currentActive - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (activeIndex >= 0 && suggestions[activeIndex]) pick(suggestions[activeIndex]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      // The list closes; the dialog behind it stays open.
      stopModalClose(event);
      close();
    } else if (event.key === 'Tab') {
      close();
    }
  };

  // The matched fragment gets the accent; the rest stays plain.
  const renderSuggestion = (suggestion: string) => {
    const index = suggestion.toLowerCase().indexOf(normalized);
    if (index < 0) return suggestion;
    return (
      <>
        {suggestion.slice(0, index)}
        <span className="creu-autocomplete__match">{suggestion.slice(index, index + normalized.length)}</span>
        {suggestion.slice(index + normalized.length)}
      </>
    );
  };

  const classes = ['creu-combobox'];
  if (className) classes.push(className);

  return (
    <div ref={wrapperRef} className={classes.join(' ')} data-invalid={invalid || undefined}>
      <Input
        ref={ref}
        size={size}
        value={current}
        placeholder={placeholder}
        disabled={disabled}
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && activeIndex >= 0 ? `${listId}-opt-${activeIndex}` : undefined}
        aria-autocomplete="list"
        onChange={(event) => {
          const next = event.target.value;
          commit(next);
          setActiveIndex(-1);
          const filtered = options.filter(
            (option) => option.toLowerCase().includes(next.trim().toLowerCase())
              && option.toLowerCase() !== next.trim().toLowerCase(),
          );
          setOpen(next.trim() !== '' && filtered.length > 0);
        }}
        onKeyDown={onKeyDown}
        {...rest}
      />
      {open && suggestions.length > 0 ? createPortal(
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
          {suggestions.map((suggestion, index) => (
            <div
              key={suggestion}
              id={`${listId}-opt-${index}`}
              role="option"
              data-option-index={index}
              aria-selected={index === activeIndex}
              className={[
                'creu-combobox__option',
                index === activeIndex ? 'creu-combobox__option--active' : '',
              ].join(' ')}
              onPointerEnter={() => setActiveIndex(index)}
              onClick={() => pick(suggestion)}
            >
              <span className="creu-combobox__option-label">{renderSuggestion(suggestion)}</span>
            </div>
          ))}
        </div>,
        document.body,
      ) : null}
    </div>
  );
});

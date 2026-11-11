import { forwardRef, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { InputHTMLAttributes, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Input } from './Input';
import type { InputSize } from './Input';
import './Combobox.css';

export interface AutocompleteProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onChange' | 'type'> {
  /** Podpowiedzi — dowolny tekst można też zostawić własny. */
  options: string[];
  /** Wpisany tekst — tryb kontrolowany. */
  value?: string;
  /** Tekst początkowy — tryb niekontrolowany. */
  defaultValue?: string;
  /** Wywoływane po każdej zmianie tekstu (również po podpowiedzi). */
  onValueChange?: (value: string) => void;
  /** Rozmiar. Domyślnie "md". */
  size?: InputSize;
  /** Stan błędu. */
  invalid?: boolean;
  /** Wyłącza pole. */
  disabled?: boolean;
  /** Maksymalna liczba podpowiedzi. Domyślnie 8. */
  maxSuggestions?: number;
  /** Etykieta dla czytników ekranu. */
  'aria-label'?: string;
}

/** Autocomplete — wpisywanie dowolnego tekstu z podpowiedziami pod spodem.
 *  Trafienie ma podświetlony dopasowany fragment; Enter wybiera podświetloną
 *  podpowiedź, ale własny tekst zawsze zostaje. */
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
  const [dropUp, setDropUp] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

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
      if (!wrapperRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const list = listRef.current;
    const wrapper = wrapperRef.current;
    if (!list || !wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    setDropUp(spaceBelow < list.offsetHeight + 8 && spaceAbove > spaceBelow);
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
      close();
    } else if (event.key === 'Tab') {
      close();
    }
  };

  // Fragment trafienia podświetlamy akcentem, reszta zostaje zwykła.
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
      {open && suggestions.length > 0 ? (
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={rest['aria-label']}
          className={['creu-combobox__list', dropUp ? 'creu-combobox__list--top' : ''].join(' ')}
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
        </div>
      ) : null}
    </div>
  );
});

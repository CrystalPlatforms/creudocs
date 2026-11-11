import { forwardRef, useRef, useState } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { Input } from './Input';
import type { InputSize } from './Input';
import { InputGroup } from './InputGroup';
import { IconSearch, IconX } from './icons';

export interface SearchFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onChange' | 'type'> {
  /** Wartość — tryb kontrolowany. */
  value?: string;
  /** Wartość początkowa — tryb niekontrolowany. */
  defaultValue?: string;
  /** Wywoływane po każdej zmianie (wpisanie lub wyczyszczenie). */
  onValueChange?: (value: string) => void;
  /** Rozmiar. Domyślnie "md". */
  size?: InputSize;
  /** Stan błędu. */
  invalid?: boolean;
  /** Własna ikona zamiast domyślnej lupy (np. z zestawu ikon aplikacji). */
  icon?: ReactNode;
  /** Wywoływane po kliknięciu przycisku czyszczenia (obok onValueChange("")). */
  onClear?: () => void;
  /** Tekst podpowiedzi. */
  placeholder?: string;
}

/** Pole wyszukiwania — grupa z lupą z przodu i krzyżykiem czyszczenia z tyłu,
 *  który pojawia się dopiero, gdy jest co czyścić. Domyślna lupa jest
 *  rysowana w CSS — biblioteka nie zależy od żadnego zestawu ikon. */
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

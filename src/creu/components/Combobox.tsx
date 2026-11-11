import { forwardRef, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { InputHTMLAttributes, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react';
import { Input } from './Input';
import type { InputSize } from './Input';
import { IconCheck } from './icons';
import './Combobox.css';

/** Jedna pozycja podpowiedzi. */
export interface ComboboxOption {
  /** Unikalna wartość. */
  value: string;
  /** Tekst pozycji. */
  label: string;
  /** Element przed tekstem, np. ikona. */
  icon?: ReactNode;
  /** Wyłączona pozycja. */
  disabled?: boolean;
}

export interface ComboboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onChange'> {
  /** Pozycje do wyboru — filtrowane po wpisaniu. */
  options: ComboboxOption[];
  /** Wybrana wartość — tryb kontrolowany. `null` = puste. */
  value?: string | null;
  /** Wartość początkowa — tryb niekontrolowany. */
  defaultValue?: string | null;
  /** Wywoływane po wyborze lub wyczyszczeniu pola. */
  onValueChange?: (value: string | null) => void;
  /** Rozmiar. Domyślnie "md". */
  size?: InputSize;
  /** Stan błędu. */
  invalid?: boolean;
  /** Wyłącza pole. */
  disabled?: boolean;
  /** Tekst, gdy nic nie pasuje. Domyślnie "No matches". */
  emptyMessage?: string;
  /** Etykieta dla czytników ekranu. */
  'aria-label'?: string;
}

const checkIcon = <IconCheck size={14} />;

/** Combobox — Input z listą podpowiedzi filtrowanych po wpisaniu.
 *  Wartością może być tylko pozycja z listy; Enter wybiera podświetloną,
 *  Esc zamyka listę, Backspace do zera czyści wybór. */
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
  const [dropUp, setDropUp] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const controlled = value !== undefined;
  const current = controlled ? value : internalValue;
  const selectedOption = options.find((option) => option.value === current) ?? null;

  const commit = (next: string | null, nextLabel: string) => {
    // Tekst w polu to widok wyboru — aktualizujemy go zawsze, niezależnie
    // od tego, czy wartość jest kontrolowana.
    setQuery(nextLabel);
    if (!controlled) setInternalValue(next);
    onValueChange?.(next);
  };

  const close = () => {
    setOpen(false);
    setActiveIndex(-1);
    // Wychodzimy z połowy wpisanego tekstu — wracamy do etykiety wyboru.
    setQuery(selectedOption?.label ?? '');
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      {open ? (
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={rest['aria-label']}
          className={['creu-combobox__list', dropUp ? 'creu-combobox__list--top' : ''].join(' ')}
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
        </div>
      ) : null}
    </div>
  );
});

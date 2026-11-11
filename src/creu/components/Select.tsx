import { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react';
import { IconCheck, IconChevronDown, IconX } from './icons';
import './Select.css';

/** Jedna pozycja w liście wyboru. */
export interface SelectOption {
  /** Unikalna wartość. */
  value: string;
  /** Tekst pozycji. */
  label: string;
  /** Element przed tekstem, np. ikona. */
  icon?: ReactNode;
  /** Wyłączona pozycja. */
  disabled?: boolean;
}

export interface SelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Pozycje listy. */
  options: SelectOption[];
  /** Wybrana wartość — tryb kontrolowany. `null` = nic nie wybrane. */
  value?: string | null;
  /** Wartość początkowa — tryb niekontrolowany. */
  defaultValue?: string | null;
  /** Wywoływane po wyborze lub wyczyszczeniu. */
  onValueChange?: (value: string | null) => void;
  /** Tekst, gdy nic nie wybrano. */
  placeholder?: string;
  /** Rozmiar. Domyślnie "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Stan błędu. */
  invalid?: boolean;
  /** Wyłącza pole. */
  disabled?: boolean;
  /** Pokazuje przycisk czyszczenia przy wybranej wartości. */
  clearable?: boolean;
  /** Etykieta dla czytników ekranu. */
  'aria-label'?: string;
}

const sizeClass: Record<NonNullable<SelectProps['size']>, string> = {
  sm: 'creu-select--sm',
  md: 'creu-select--md',
  lg: 'creu-select--lg',
};

const checkIcon = <IconCheck size={14} />;

const crossIcon = <IconX size={12} />;

const chevronIcon = <IconChevronDown size={14} className="creu-select__chevron" />;

/** Select — pole jak Input (flat, fokus wciska i zalewa ramkę akcentem)
 *  z listą wyboru pod spodem. Nawigacja strzałkami, Enter wybiera,
 *  Esc zamyka. */
export const Select = forwardRef<HTMLDivElement, SelectProps>(function Select(
  {
    options,
    value,
    defaultValue = null,
    onValueChange,
    placeholder = 'Select…',
    size = 'md',
    invalid,
    disabled,
    clearable,
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState<string | null>(defaultValue);
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const current = value !== undefined ? value : internalValue;
  const selectedOption = options.find((option) => option.value === current) ?? null;

  const commit = (next: string | null) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  const close = useCallback(() => {
    setOpen(false);
    setActiveIndex(-1);
  }, []);
  // Klik poza komponentem zamyka listę.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, close]);

  // Lista otwiera się w dół; gdy brakuje miejsca, a jest nad — w górę.
  useLayoutEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    const list = listRef.current;
    if (!root || !list) return;
    const rootRect = root.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rootRect.bottom;
    const spaceAbove = rootRect.top;
    setDropUp(spaceBelow < list.offsetHeight + 8 && spaceAbove > spaceBelow);
  }, [open]);

  // Aktywna pozycja zawsze w kadrze listy.
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    listRef.current
      ?.querySelector(`[data-option-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  const openList = () => {
    const selectedIndex = options.findIndex((option) => option.value === current);
    const fallback = options.findIndex((option) => !option.disabled);
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : fallback);
    setOpen(true);
  };

  const moveActive = (step: 1 | -1) => {
    setActiveIndex((currentActive) => {
      let next = currentActive;
      for (let i = 0; i < options.length; i += 1) {
        next = (next + step + options.length) % options.length;
        if (!options[next]?.disabled) return next;
      }
      return currentActive;
    });
  };

  const pick = (option: SelectOption) => {
    if (option.disabled) return;
    commit(option.value);
    close();
  };

  const onKeyDown = (event: ReactKeyboardEvent) => {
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
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(options.findIndex((option) => !option.disabled));
    } else if (event.key === 'End') {
      event.preventDefault();
      for (let i = options.length - 1; i >= 0; i -= 1) {
        if (!options[i].disabled) {
          setActiveIndex(i);
          break;
        }
      }
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (activeIndex >= 0) pick(options[activeIndex]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      close();
    }
  };

  const classes = ['creu-select', sizeClass[size]];
  if (open) classes.push('creu-select--open');
  if (className) classes.push(className);

  return (
    <div ref={ref ?? rootRef} className={classes.join(' ')} data-invalid={invalid || undefined} {...rest}>
      <div ref={rootRef} className="creu-select__anchor">
        <button
          type="button"
          className="creu-select__trigger"
          onClick={() => (open ? close() : openList())}
          onKeyDown={onKeyDown}
          disabled={disabled}
          role="combobox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-haspopup="listbox"
          aria-activedescendant={open && activeIndex >= 0 ? `${listId}-opt-${activeIndex}` : undefined}
          aria-label={rest['aria-label']}
        >
          <span className={selectedOption ? 'creu-select__label' : 'creu-select__label creu-select__label--placeholder'}>
            {selectedOption ? (
              <>
                {selectedOption.icon ? <span className="creu-select__icon">{selectedOption.icon}</span> : null}
                {selectedOption.label}
              </>
            ) : (
              placeholder
            )}
          </span>
          {clearable && selectedOption && !disabled ? (
            <span
              role="button"
              tabIndex={-1}
              className="creu-select__clear"
              aria-label="Clear selection"
              onClick={(event) => {
                event.stopPropagation();
                commit(null);
              }}
              onKeyDown={(event) => event.preventDefault()}
            >
              {crossIcon}
            </span>
          ) : null}
          {chevronIcon}
        </button>

        {open ? (
          <div
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={rest['aria-label']}
            className={[
              'creu-select__list',
              dropUp ? 'creu-select__list--top' : '',
            ].join(' ')}
          >
            {options.map((option, index) => (
              <div
                key={option.value}
                id={`${listId}-opt-${index}`}
                role="option"
                data-option-index={index}
                aria-selected={option.value === current}
                aria-disabled={option.disabled || undefined}
                className={[
                  'creu-select__option',
                  index === activeIndex ? 'creu-select__option--active' : '',
                  option.disabled ? 'creu-select__option--disabled' : '',
                ].join(' ')}
                onPointerEnter={() => !option.disabled && setActiveIndex(index)}
                onClick={() => pick(option)}
              >
                {option.icon ? <span className="creu-select__icon">{option.icon}</span> : null}
                <span className="creu-select__option-label">{option.label}</span>
                {option.value === current ? <span className="creu-select__check">{checkIcon}</span> : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
});

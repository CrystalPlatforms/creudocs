import { forwardRef, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react';
import { Chip } from './Chip';
import { IconCheck, IconChevronDown, IconX } from './icons';
import './MultiSelect.css';

/** Jedna pozycja w liście wielokrotnego wyboru. */
export interface MultiSelectOption {
  /** Unikalna wartość. */
  value: string;
  /** Tekst pozycji. */
  label: string;
  /** Element przed tekstem, np. ikona. */
  icon?: ReactNode;
  /** Wyłączona pozycja. */
  disabled?: boolean;
}

export interface MultiSelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Pozycje listy. */
  options: MultiSelectOption[];
  /** Wybrane wartości — tryb kontrolowany. */
  value?: string[];
  /** Wybrane wartości na start — tryb niekontrolowany. */
  defaultValue?: string[];
  /** Wywoływane po każdej zmianie zestawu. */
  onValueChange?: (value: string[]) => void;
  /** Tekst, gdy nic nie wybrano. */
  placeholder?: string;
  /** Ile chipów pokazać wprost, zanim pojawi się "+N". Domyślnie 3. */
  maxVisibleChips?: number;
  /** Rozmiar. Domyślnie "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Stan błędu. */
  invalid?: boolean;
  /** Wyłącza pole. */
  disabled?: boolean;
  /** Pokazuje przycisk czyszczenia wszystkich. */
  clearable?: boolean;
  /** Etykieta dla czytników ekranu. */
  'aria-label'?: string;
}

const checkIcon = <IconCheck size={14} />;

const crossIcon = <IconX size={12} />;

const chevronIcon = <IconChevronDown size={14} className="creu-multi-select__chevron" />;

/** Multi Select — pole z chipami wybranych pozycji i listą z fajeczkami.
 *  Wybieranie kilku pozycji nie zamyka listy; chipy znikają krzyżykiem. */
export const MultiSelect = forwardRef<HTMLDivElement, MultiSelectProps>(function MultiSelect(
  {
    options,
    value,
    defaultValue = [],
    onValueChange,
    placeholder = 'Select…',
    maxVisibleChips = 3,
    size = 'md',
    invalid,
    disabled,
    clearable,
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue);
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const current = value !== undefined ? value : internalValue;
  const selectedOptions = current
    .map((item) => options.find((option) => option.value === item))
    .filter((option): option is MultiSelectOption => option != null);

  const commit = (next: string[]) => {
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

  const openList = () => {
    setActiveIndex(options.findIndex((option) => !option.disabled));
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

  const toggle = (option: MultiSelectOption) => {
    if (option.disabled) return;
    commit(
      current.includes(option.value)
        ? current.filter((item) => item !== option.value)
        : [...current, option.value],
    );
  };

  const removeOne = (item: string) => {
    if (disabled) return;
    commit(current.filter((value) => value !== item));
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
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
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (activeIndex >= 0) toggle(options[activeIndex]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      close();
    }
  };

  const visibleChips = selectedOptions.slice(0, maxVisibleChips);
  const hiddenCount = selectedOptions.length - visibleChips.length;

  const classes = ['creu-multi-select', `creu-multi-select--${size}`];
  if (open) classes.push('creu-multi-select--open');
  if (className) classes.push(className);

  return (
    <div ref={ref} className="creu-multi-select__anchor" data-invalid={invalid || undefined} {...rest}>
      <div ref={wrapperRef} className={classes.join(' ')}>
        <div
          role="combobox"
          tabIndex={disabled ? -1 : 0}
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && activeIndex >= 0 ? `${listId}-opt-${activeIndex}` : undefined}
          aria-haspopup="listbox"
          aria-label={rest['aria-label']}
          className="creu-multi-select__trigger"
          onClick={() => {
            if (disabled) return;
            if (open) close();
            else openList();
          }}
          onKeyDown={onKeyDown}
        >
          {selectedOptions.length === 0 ? (
            <span className="creu-multi-select__placeholder">{placeholder}</span>
          ) : (
            <span className="creu-multi-select__chips">
              {visibleChips.map((option) => (
                <Chip
                  key={option.value}
                  size="sm"
                  onClick={(event) => {
                    // Klik na chip usuwa pozycję — krzyżyk zostaje jako druga opcja.
                    event.stopPropagation();
                    removeOne(option.value);
                  }}
                  onRemove={(event) => {
                    event.stopPropagation();
                    removeOne(option.value);
                  }}
                  removeLabel={`Remove ${option.label}`}
                >
                  {option.icon ? <span className="creu-multi-select__chip-icon">{option.icon}</span> : null}
                  {option.label}
                </Chip>
              ))}
              {hiddenCount > 0 ? <span className="creu-multi-select__more">+{hiddenCount}</span> : null}
            </span>
          )}
          {clearable && selectedOptions.length > 0 && !disabled ? (
            <span
              role="button"
              tabIndex={-1}
              className="creu-multi-select__clear"
              aria-label="Clear all"
              onClick={(event) => {
                event.stopPropagation();
                commit([]);
              }}
              onKeyDown={(event) => event.preventDefault()}
            >
              {crossIcon}
            </span>
          ) : null}
          {chevronIcon}
        </div>

        {open ? (
          <div
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={rest['aria-label']}
            aria-multiselectable="true"
            className={['creu-multi-select__list', dropUp ? 'creu-multi-select__list--top' : ''].join(' ')}
          >
            {options.map((option, index) => {
              const isSelected = current.includes(option.value);
              return (
                <div
                  key={option.value}
                  id={`${listId}-opt-${index}`}
                  role="option"
                  data-option-index={index}
                  aria-selected={isSelected}
                  aria-disabled={option.disabled || undefined}
                  className={[
                    'creu-multi-select__option',
                    index === activeIndex ? 'creu-multi-select__option--active' : '',
                    option.disabled ? 'creu-multi-select__option--disabled' : '',
                  ].join(' ')}
                  onPointerEnter={() => !option.disabled && setActiveIndex(index)}
                  onClick={() => toggle(option)}
                >
                  {option.icon ? <span className="creu-multi-select__chip-icon">{option.icon}</span> : null}
                  <span className="creu-multi-select__option-label">{option.label}</span>
                  {isSelected ? <span className="creu-multi-select__check">{checkIcon}</span> : null}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
});

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Chip } from './Chip';
import { isOutsideMenu, stopModalClose, useFloatingMenu } from './floating';
import { IconCheck, IconChevronDown, IconX } from './icons';
import './MultiSelect.css';

/** Gap between chips — must match the gap in .creu-multi-select__chips. */
const CHIP_GAP = 4;

/** Largest number of chips that fits in `available` px together with the "+N" badge (when hiding some).
 *  The badge must stay fully visible, so it is always counted; if nothing fits, only the badge remains. */
function fitChips(
  widths: number[],
  available: number,
  max: number,
  badgeWidth: (hidden: number) => number,
): number {
  const total = widths.length;
  const limit = Math.min(max, total);
  // prefix[k] = width of k chips plus a gap after each; the last gap counts only when the badge is present.
  const prefix = [0];
  for (let i = 0; i < total; i += 1) prefix.push(prefix[i] + widths[i] + CHIP_GAP);
  const needed = (k: number) => (k < total ? prefix[k] + badgeWidth(total - k) : prefix[k] - CHIP_GAP);
  for (let k = limit; k >= 1; k -= 1) {
    if (needed(k) <= available) return k;
  }
  return 0;
}

/** One item in the multi-select list. */
export interface MultiSelectOption {
  /** Unique value. */
  value: string;
  /** Item text. */
  label: string;
  /** Node shown before the text, e.g. an icon. */
  icon?: ReactNode;
  /** Disables the item. */
  disabled?: boolean;
}

export interface MultiSelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** List items. */
  options: MultiSelectOption[];
  /** Selected values — controlled mode. */
  value?: string[];
  /** Initial selected values — uncontrolled mode. */
  defaultValue?: string[];
  /** Called after every change to the set. */
  onValueChange?: (value: string[]) => void;
  /** Text shown when nothing is selected. */
  placeholder?: string;
  /** Upper limit on chips shown inline before the "+N" badge appears. Defaults to 3.
      There are never more chips than fit in the field — the overflow also collapses into "+N". */
  maxVisibleChips?: number;
  /** Size. Defaults to "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Error state. */
  invalid?: boolean;
  /** Disables the field. */
  disabled?: boolean;
  /** Shows the clear-all button. */
  clearable?: boolean;
  /** Label for screen readers. */
  'aria-label'?: string;
}

const checkIcon = <IconCheck size={14} />;

const crossIcon = <IconX size={12} />;

const chevronIcon = <IconChevronDown size={14} className="creu-multi-select__chevron" />;

/** Multi Select — a field with chips for the selected items and a list with check marks.
 *  Selecting multiple items keeps the list open; chips are removed with the X. */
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
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  // The list renders at <body> as position: fixed — it escapes clipping inside
  // modals and floats over the dialog (position comes from the field's rect).
  const { style: listStyle, dropUp } = useFloatingMenu(open, wrapperRef, listRef);

  // Measured chip and badge widths plus the space in the chip row — see measure() below.
  const [measured, setMeasured] = useState<{
    widths: number[];
    badgeNarrow: number;
    badgeWide: number;
    available: number;
  } | null>(null);

  const current = value !== undefined ? value : internalValue;
  const selectedOptions = current
    .map((item) => options.find((option) => option.value === item))
    .filter((option): option is MultiSelectOption => option != null);

  // One layout read per change: natural chip widths from the hidden measuring layer
  // (all selected chips plus two "+8" and "+88" badge samples) and the space in the chip row.
  const measure = useCallback(() => {
    const row = chipsRef.current;
    const layer = measureRef.current;
    if (!row || !layer) return;
    const widths: number[] = [];
    let badgeNarrow = 0;
    let badgeWide = 0;
    for (const node of Array.from(layer.children)) {
      const element = node as HTMLElement;
      if (element.dataset.measure === 'narrow') badgeNarrow = element.offsetWidth;
      else if (element.dataset.measure === 'wide') badgeWide = element.offsetWidth;
      else widths.push(element.offsetWidth);
    }
    setMeasured({ widths, badgeNarrow, badgeWide, available: row.clientWidth });
  }, []);

  // Measure after every render where the chip content or field size changed — before paint,
  // so the first frame never shows clipped chips.
  const selectedKey = selectedOptions.map((option) => `${option.value}\u0000${option.label}`).join('\u0001');
  useLayoutEffect(() => {
    if (selectedOptions.length > 0) measure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure, selectedKey, size, clearable, disabled]);

  // Field width changes (window, container) — a ResizeObserver on the wrapper, not the window.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => measure());
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [measure]);

  // Theme changes can shift metrics (e.g. chip border thickness) — watch data-theme on <html>.
  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return undefined;
    const observer = new MutationObserver(() => measure());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, [measure]);

  // Webfonts load after the first render and change widths — re-measure once fonts are ready.
  useEffect(() => {
    if (typeof document === 'undefined' || !document.fonts) return undefined;
    document.fonts.ready.then(measure).catch(() => undefined);
    return undefined;
  }, [measure]);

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
      // The list closes; the dialog behind it stays open.
      stopModalClose(event);
      close();
    } else if (event.key === 'Tab') {
      close();
    }
  };

  // How many chips to show: the maxVisibleChips limit first, then what actually fits in the row
  // together with the "+N" badge. Without a measurement (first render) the limit is shown — the layout effect corrects it before paint.
  const layout = measured;
  const visibleCount = layout && layout.widths.length === selectedOptions.length
    ? fitChips(
        layout.widths,
        layout.available,
        maxVisibleChips,
        (hidden) => (hidden >= 10 ? layout.badgeWide : layout.badgeNarrow),
      )
    : Math.min(maxVisibleChips, selectedOptions.length);
  const visibleChips = selectedOptions.slice(0, visibleCount);
  const hiddenOptions = selectedOptions.slice(visibleCount);
  const hiddenCount = hiddenOptions.length;
  const hiddenLabel = `${hiddenCount} more: ${hiddenOptions.map((option) => option.label).join(', ')}`;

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
            <span ref={chipsRef} className="creu-multi-select__chips">
              {visibleChips.map((option) => (
                <Chip
                  key={option.value}
                  size="sm"
                  onClick={(event) => {
                    // Clicking a chip removes the item — the X stays as a second option.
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
              {hiddenCount > 0 ? (
                // Hidden items stay keyboard-accessible through the listbox; the badge only lists them.
                <span className="creu-multi-select__more" aria-label={hiddenLabel} title={hiddenLabel}>
                  +{hiddenCount}
                </span>
              ) : null}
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

        {open ? createPortal(
          <div
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={rest['aria-label']}
            aria-multiselectable="true"
            className={[
              'creu-multi-select__list',
              'creu-multi-select__list--floating',
              dropUp ? 'creu-multi-select__list--top' : '',
            ].join(' ')}
            style={listStyle ? { left: listStyle.left, top: listStyle.top, minWidth: listStyle.minWidth } : undefined}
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
          </div>,
          document.body,
        ) : null}

        {/* Hidden measuring layer — all selected chips at natural width
            plus two badge samples (1- and 2-digit). Inert: excluded from focus and the accessibility tree. */}
        {selectedOptions.length > 0 ? (
          <div ref={measureRef} className="creu-multi-select__measure" aria-hidden="true" inert>
            {selectedOptions.map((option) => (
              <Chip key={option.value} size="sm" tabIndex={-1} onRemove={() => undefined} removeLabel="Remove">
                {option.icon ? <span className="creu-multi-select__chip-icon">{option.icon}</span> : null}
                {option.label}
              </Chip>
            ))}
            <span className="creu-multi-select__more" data-measure="narrow">+8</span>
            <span className="creu-multi-select__more" data-measure="wide">+88</span>
          </div>
        ) : null}
      </div>
    </div>
  );
});

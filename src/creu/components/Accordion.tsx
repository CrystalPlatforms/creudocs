// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { createContext, forwardRef, useContext, useId, useRef, useState } from 'react';
import type { ElementType, HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { IconChevronDown, IconPlus } from './icons';
import { inertRef } from './inert';
import './Accordion.css';

/** Mode: "single" — one section at a time, "multiple" — any number. */
export type AccordionType = 'single' | 'multiple';
export type AccordionSize = 'sm' | 'md' | 'lg';
/** Section indicator: chevron or plus (they rotate when opened). */
export type AccordionIndicator = 'chevron' | 'plus' | 'none';

/** Value of the open sections: string in single mode ("" = all closed), string[] in multiple. */
export type AccordionValue = string | string[];

interface AccordionContextValue {
  size: AccordionSize;
  indicator: AccordionIndicator;
  disabled: boolean;
  isOpen: (value: string) => boolean;
  toggle: (value: string) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

const toList = (value: AccordionValue | undefined): string[] => {
  if (value == null || value === '') return [];
  return Array.isArray(value) ? value : [value];
};

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Mode. Defaults to "single". */
  type?: AccordionType;
  /** In single mode: an open section can be closed again. Defaults to true. */
  collapsible?: boolean;
  /** Open sections — controlled mode (string or string[], matching type). */
  value?: AccordionValue;
  /** Open sections on mount — uncontrolled mode. */
  defaultValue?: AccordionValue;
  /** Called after a change (type matches value). */
  onValueChange?: (value: AccordionValue) => void;
  /** Size. Defaults to "md". */
  size?: AccordionSize;
  /** Indicator in the headers. Defaults to "chevron". */
  indicator?: AccordionIndicator;
  /** Disables all sections. */
  disabled?: boolean;
  /** Shell: "bordered" — frame with rounded corners, "plain" — for embedding in a card. Defaults to "bordered". */
  variant?: 'bordered' | 'plain';
  /** Sections — AccordionItem. */
  children?: ReactNode;
}

/**
 * Accordion — list of collapsible sections (AccordionItem). Each header is a button
 * with aria-expanded and aria-controls, and the panel is a region named by the header.
 * Arrow up/down and Home/End move focus between headers.
 */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
  {
    type = 'single',
    collapsible = true,
    value,
    defaultValue,
    onValueChange,
    size = 'md',
    indicator = 'chevron',
    disabled = false,
    variant = 'bordered',
    className,
    onKeyDown,
    children,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState<AccordionValue>(
    () => defaultValue ?? (type === 'multiple' ? [] : ''),
  );
  const current = value ?? internalValue;
  const openList = toList(current);
  const rootRef = useRef<HTMLDivElement>(null);

  const isOpen = (item: string) => openList.includes(item);

  const toggle = (item: string) => {
    let next: AccordionValue;
    if (type === 'multiple') {
      next = isOpen(item) ? openList.filter((entry) => entry !== item) : [...openList, item];
    } else if (isOpen(item)) {
      // In single mode, an open section can only be closed when collapsible.
      if (!collapsible) return;
      next = '';
    } else {
      next = item;
    }
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  // Focus moves between headers (as in the WAI-ARIA accordion).
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const headers = Array.from(
      rootRef.current?.querySelectorAll<HTMLButtonElement>('[data-creu-accordion-header]:not(:disabled)') ?? [],
    );
    if (headers.length === 0) return;
    const currentIdx = headers.indexOf(document.activeElement as HTMLButtonElement);
    let target: number | null = null;
    if (event.key === 'ArrowDown') target = (currentIdx + 1) % headers.length;
    else if (event.key === 'ArrowUp') target = (currentIdx - 1 + headers.length) % headers.length;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = headers.length - 1;
    if (target == null) return;
    event.preventDefault();
    headers[target]?.focus();
  };

  const classes = ['creu-accordion', `creu-accordion--${variant}`, `creu-accordion--${size}`];
  if (className) classes.push(className);

  // One element: the ref passed through plus our own for keyboard navigation across headers.
  const setRootRef = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <AccordionContext.Provider value={{ size, indicator, disabled, isOpen, toggle }}>
      <div ref={setRootRef} className={classes.join(' ')} onKeyDown={handleKeyDown} {...rest}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
});

export interface AccordionItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Unique section value. */
  value: string;
  /** Title in the header. */
  title: ReactNode;
  /** Description below the title in the header. */
  description?: ReactNode;
  /** Disables this section. */
  disabled?: boolean;
  /** Title element — pick the level to match the page hierarchy. Defaults to "h3". */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5';
  /** Section content. */
  children?: ReactNode;
}

/** Accordion section — a header with a button and the region panel. */
export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(function AccordionItem(
  {
    value,
    title,
    description,
    disabled = false,
    titleAs: Title = 'h3',
    className,
    children,
    ...rest
  },
  ref,
) {
  const accordion = useContext(AccordionContext);
  const triggerId = useId();
  const panelId = useId();
  const open = accordion?.isOpen(value) ?? false;
  const isDisabled = disabled || (accordion?.disabled ?? false);
  const indicator = accordion?.indicator ?? 'chevron';
  const TitleTag = Title as ElementType;

  const classes = ['creu-accordion__item'];
  if (open) classes.push('creu-accordion__item--open');
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} data-state={open ? 'open' : 'closed'} {...rest}>
      <TitleTag className="creu-accordion__heading">
        <button
          id={triggerId}
          type="button"
          className={`creu-accordion__trigger creu-accordion__trigger--${indicator}`}
          aria-expanded={open}
          aria-controls={panelId}
          disabled={isDisabled}
          data-creu-accordion-header=""
          onClick={() => accordion?.toggle(value)}
        >
          <span className="creu-accordion__heading-text">
            <span className="creu-accordion__title">{title}</span>
            {description != null ? <span className="creu-accordion__description">{description}</span> : null}
          </span>
          {indicator !== 'none' ? (
            <span className="creu-accordion__indicator" aria-hidden="true">
              {indicator === 'plus' ? <IconPlus /> : <IconChevronDown />}
            </span>
          ) : null}
        </button>
      </TitleTag>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className="creu-accordion__panel"
        data-state={open ? 'open' : 'closed'}
      >
        <div className="creu-accordion__inner" ref={inertRef(!open)}>
          <div className="creu-accordion__content">{children}</div>
        </div>
      </div>
    </div>
  );
});

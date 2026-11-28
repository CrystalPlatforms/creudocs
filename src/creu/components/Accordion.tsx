import { createContext, forwardRef, useContext, useId, useRef, useState } from 'react';
import type { ElementType, HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { IconChevronDown, IconPlus } from './icons';
import { inertRef } from './inert';
import './Accordion.css';

/** Tryb: "single" — jedna sekcja na raz, "multiple" — dowolna liczba. */
export type AccordionType = 'single' | 'multiple';
export type AccordionSize = 'sm' | 'md' | 'lg';
/** Wskaźnik sekcji: strzałka albo plus (obracają się po otwarciu). */
export type AccordionIndicator = 'chevron' | 'plus' | 'none';

/** Wartość aktywnych sekcji: string w trybie single ("" = zamknięte), string[] w multiple. */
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
  /** Tryb. Domyślnie "single". */
  type?: AccordionType;
  /** W trybie single: otwartą sekcję można z powrotem zamknąć. Domyślnie true. */
  collapsible?: boolean;
  /** Otwarte sekcje — tryb kontrolowany (string albo string[], jak type). */
  value?: AccordionValue;
  /** Otwarte sekcje na start — tryb niekontrolowany. */
  defaultValue?: AccordionValue;
  /** Wywoływane po zmianie (typ zgodny z value). */
  onValueChange?: (value: AccordionValue) => void;
  /** Rozmiar. Domyślnie "md". */
  size?: AccordionSize;
  /** Wskaźnik w nagłówkach. Domyślnie "chevron". */
  indicator?: AccordionIndicator;
  /** Wyłącza wszystkie sekcje. */
  disabled?: boolean;
  /** Obudowa: "bordered" — ramka i zaokrąglenie, "plain" — do osadzenia w karcie. Domyślnie "bordered". */
  variant?: 'bordered' | 'plain';
  /** Sekcje — AccordionItem. */
  children?: ReactNode;
}

/**
 * Accordion — lista sekcji rozwijanych (AccordionItem). Nagłówek to przycisk
 * z aria-expanded i aria-controls, panel to region nazwany nagłówkiem.
 * Strzałki góra/dół i Home/End przenoszą fokus między nagłówkami.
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
      // W single otwartą sekcję da się zamknąć tylko, gdy collapsible.
      if (!collapsible) return;
      next = '';
    } else {
      next = item;
    }
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  // Fokus przenosi się między nagłówkami (jak w WAI-ARIA accordion).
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

  // Jeden element: ref przekazany dalej i własny do nawigacji klawiaturą po nagłówkach.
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
  /** Unikalna wartość sekcji. */
  value: string;
  /** Tytuł w nagłówku. */
  title: ReactNode;
  /** Opis pod tytułem w nagłówku. */
  description?: ReactNode;
  /** Wyłącza tę sekcję. */
  disabled?: boolean;
  /** Element tytułu — dobierz poziom do hierarchii strony. Domyślnie "h3". */
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5';
  /** Treść sekcji. */
  children?: ReactNode;
}

/** Sekcja akordeonu — nagłówek z przyciskiem i panel regionu. */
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

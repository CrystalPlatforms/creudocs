import { createContext, forwardRef, useContext, useId, useState } from 'react';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { IconChevronDown, IconPlus } from './icons';
import { inertRef } from './inert';
import './Collapsible.css';

/** Wskaźnik stanu na wyzwalaczu: strzałka obraca się o 180°, plus zmienia się w krzyżyk. */
export type CollapsibleIndicator = 'chevron' | 'plus' | 'none';

interface CollapsibleContextValue {
  open: boolean;
  disabled: boolean;
  triggerId: string;
  contentId: string;
  indicator: CollapsibleIndicator;
  toggle: () => void;
}

const CollapsibleContext = createContext<CollapsibleContextValue | null>(null);

export interface CollapsibleProps extends HTMLAttributes<HTMLDivElement> {
  /** Otwarty — tryb kontrolowany. */
  open?: boolean;
  /** Stan początkowy — tryb niekontrolowany. Domyślnie false. */
  defaultOpen?: boolean;
  /** Wywoływane przy każdej zmianie stanu. */
  onOpenChange?: (open: boolean) => void;
  /** Wyłącza wyzwalacz. */
  disabled?: boolean;
  /** Obudowa: bez ramki albo z ramką i zaokrągleniem. Domyślnie "plain". */
  variant?: 'plain' | 'bordered';
  /** Wskaźnik stanu dla wyzwalacza. Domyślnie "chevron". */
  indicator?: CollapsibleIndicator;
}

/**
 * Collapsible — jeden region rozwijany: wyzwalacz (CollapsibleTrigger) i treść
 * (CollapsibleContent) jako dzieci. Zamknięta treść jest zamieniona w `inert`
 * i chowana przez widoczność, więc nie trafia do czytników ekranu ani pod Tab.
 * Animacja: grid-template-rows 0fr → 1fr, wyłączona przy prefers-reduced-motion.
 */
export const Collapsible = forwardRef<HTMLDivElement, CollapsibleProps>(function Collapsible(
  {
    open,
    defaultOpen = false,
    onOpenChange,
    disabled = false,
    variant = 'plain',
    indicator = 'chevron',
    className,
    children,
    ...rest
  },
  ref,
) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const triggerId = useId();
  const contentId = useId();

  const toggle = () => {
    if (disabled) return;
    const next = !isOpen;
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const classes = ['creu-collapsible', `creu-collapsible--${variant}`];
  if (className) classes.push(className);

  return (
    <CollapsibleContext.Provider
      value={{ open: isOpen, disabled, triggerId, contentId, indicator, toggle }}
    >
      <div
        ref={ref}
        className={classes.join(' ')}
        data-state={isOpen ? 'open' : 'closed'}
        {...rest}
      >
        {children}
      </div>
    </CollapsibleContext.Provider>
  );
});

export interface CollapsibleTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  /** Element przed etykietą, np. ikona. */
  leading?: ReactNode;
  /** Wskaźnik stanu. Domyślnie z Collapsible, a bez niego "chevron". */
  indicator?: CollapsibleIndicator;
  /** Etykieta wyzwalacza. */
  children?: ReactNode;
  /** Klik — wywoływany przed przełączeniem stanu. */
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
}

/** Wyzwalacz Collapsible — przycisk z aria-expanded i aria-controls. */
export const CollapsibleTrigger = forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(
  function CollapsibleTrigger(
    { leading, indicator, className, children, onClick, disabled, type = 'button', ...rest },
    ref,
  ) {
    const collapsible = useContext(CollapsibleContext);
    const resolvedIndicator = indicator ?? collapsible?.indicator ?? 'chevron';

    const classes = ['creu-collapsible__trigger', `creu-collapsible__trigger--${resolvedIndicator}`];
    if (className) classes.push(className);

    return (
      <button
        ref={ref}
        id={collapsible?.triggerId}
        type={type}
        className={classes.join(' ')}
        aria-expanded={collapsible?.open ?? false}
        aria-controls={collapsible?.contentId}
        disabled={disabled || collapsible?.disabled}
        data-state={collapsible?.open ? 'open' : 'closed'}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          collapsible?.toggle();
        }}
        {...rest}
      >
        {leading != null ? <span className="creu-collapsible__leading">{leading}</span> : null}
        <span className="creu-collapsible__label">{children}</span>
        {resolvedIndicator !== 'none' ? (
          <span className="creu-collapsible__indicator" aria-hidden="true">
            {resolvedIndicator === 'plus' ? <IconPlus /> : <IconChevronDown />}
          </span>
        ) : null}
      </button>
    );
  },
);

export interface CollapsibleContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Treść regionu. */
  children?: ReactNode;
}

/** Treść Collapsible — region oznaczony etykietą wyzwalacza; rozwija się i zwija animacją. */
export const CollapsibleContent = forwardRef<HTMLDivElement, CollapsibleContentProps>(
  function CollapsibleContent({ className, children, ...rest }, ref) {
    const collapsible = useContext(CollapsibleContext);
    const open = collapsible?.open ?? false;

    const classes = ['creu-collapsible__panel'];
    if (className) classes.push(className);

    return (
      <div
        ref={ref}
        id={collapsible?.contentId}
        role="region"
        aria-labelledby={collapsible?.triggerId}
        className={classes.join(' ')}
        data-state={open ? 'open' : 'closed'}
        {...rest}
      >
        <div className="creu-collapsible__inner" ref={inertRef(!open)}>
          <div className="creu-collapsible__content">{children}</div>
        </div>
      </div>
    );
  },
);

// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { createContext, forwardRef, useContext, useId, useState } from 'react';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { IconChevronDown, IconPlus } from './icons';
import { inertRef } from './inert';
import './Collapsible.css';

/** State indicator on the trigger: the chevron rotates 180°, the plus turns into a cross. */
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
  /** Open — controlled mode. */
  open?: boolean;
  /** Initial state — uncontrolled mode. Defaults to false. */
  defaultOpen?: boolean;
  /** Called on every state change. */
  onOpenChange?: (open: boolean) => void;
  /** Disables the trigger. */
  disabled?: boolean;
  /** Enclosure: no outline, or outlined and rounded. Defaults to "plain". */
  variant?: 'plain' | 'bordered';
  /** State indicator for the trigger. Defaults to "chevron". */
  indicator?: CollapsibleIndicator;
}

/**
 * Collapsible — a single expandable region: a trigger (CollapsibleTrigger) and
 * content (CollapsibleContent) as children. Closed content is turned `inert`
 * and hidden via visibility, so it never reaches screen readers or Tab.
 * Animation: grid-template-rows 0fr → 1fr, disabled under prefers-reduced-motion.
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
  /** Element before the label, e.g. an icon. */
  leading?: ReactNode;
  /** State indicator. Defaults to the Collapsible's, or "chevron" without one. */
  indicator?: CollapsibleIndicator;
  /** Trigger label. */
  children?: ReactNode;
  /** Click — called before the state toggles. */
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
}

/** Collapsible trigger — a button with aria-expanded and aria-controls. */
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
  /** Region content. */
  children?: ReactNode;
}

/** Collapsible content — a region labelled by the trigger; expands and collapses with an animation. */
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

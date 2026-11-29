// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useContext, useState } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ToggleGroupContext } from './ToggleGroup';
import type { ButtonVariant } from './Button';
import type { ButtonSize } from './Button';
import './Toggle.css';

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onPressedChange'> {
  /** Pressed state — controlled mode (outside a group). */
  pressed?: boolean;
  /** Initial state — uncontrolled mode (outside a group). */
  defaultPressed?: boolean;
  /** Called when the state changes. */
  onPressedChange?: (pressed: boolean) => void;
  /** Item key — required for a Toggle inside a ToggleGroup. */
  value?: string;
  /** Style — same as Button. Defaults to "bordered". */
  variant?: ButtonVariant;
  /** Pressed-state color: "accent" — green background and text; "neutral" — gray inset without green. Defaults to "accent". */
  tone?: 'accent' | 'neutral';
  /** Size. Defaults to "md"; overridden by ToggleGroup. */
  size?: ButtonSize;
  /** Element before the text, e.g. an icon. */
  leading?: ReactNode;
}

const variantClass: Record<ButtonVariant, string> = {
  bordered: 'creu-toggle--bordered',
  accent: 'creu-toggle--accent',
  plain: 'creu-toggle--plain',
  destructive: 'creu-toggle--destructive',
};

const sizeClass: Record<ButtonSize, string> = {
  sm: 'creu-toggle--sm',
  md: 'creu-toggle--md',
  lg: 'creu-toggle--lg',
};

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  {
    pressed,
    defaultPressed = false,
    onPressedChange,
    value,
    variant = 'bordered',
    tone,
    size,
    leading,
    disabled,
    className,
    children,
    type = 'button',
    onClick,
    ...rest
  },
  ref,
) {
  const group = useContext(ToggleGroupContext);
  const [internalPressed, setInternalPressed] = useState(defaultPressed);

  // Inside a group, the group owns state and clicks; outside it, local state.
  const inGroup = group != null && value != null;
  const isPressed = inGroup ? group.isPressed(value) : (pressed ?? internalPressed);
  // Tone: own prop > group context > "accent".
  const resolvedTone = tone ?? group?.tone ?? 'accent';

  const classes = [
    'creu-toggle',
    variantClass[variant],
    sizeClass[size ?? group?.size ?? 'md'],
    resolvedTone === 'neutral' ? 'creu-toggle--tone-neutral' : '',
  ].filter(Boolean);
  if (className) classes.push(className);

  return (
    <button
      ref={ref}
      type={type}
      className={classes.join(' ')}
      aria-pressed={isPressed}
      data-pressed={isPressed || undefined}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (inGroup) {
          group.toggle(value);
        } else {
          const next = !isPressed;
          setInternalPressed(next);
          onPressedChange?.(next);
        }
      }}
      {...rest}
    >
      {leading ? <span className="creu-toggle__icon">{leading}</span> : null}
      {children != null && children !== false ? (
        <span className="creu-toggle__label">{children}</span>
      ) : null}
    </button>
  );
});

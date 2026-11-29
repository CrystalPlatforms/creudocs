// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { createContext, forwardRef, useContext } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'bordered' | 'accent' | 'plain' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonGroupContextValue {
  /** Size passed to Buttons inside the group. */
  size?: ButtonSize;
}

export const ButtonGroupContext = createContext<ButtonGroupContextValue>({});

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button style. Defaults to "bordered". */
  variant?: ButtonVariant;
  /** Size. Defaults to "md". */
  size?: ButtonSize;
  /** Shows a spinner and blocks clicks. */
  loading?: boolean;
  /** Element before the text, e.g. an icon. */
  leading?: ReactNode;
  /** Element after the text, e.g. an arrow. */
  trailing?: ReactNode;
}

const variantClass: Record<ButtonVariant, string> = {
  bordered: 'creu-button--bordered',
  accent: 'creu-button--accent',
  plain: 'creu-button--plain',
  destructive: 'creu-button--destructive',
};

const sizeClass: Record<ButtonSize, string> = {
  sm: 'creu-button--sm',
  md: 'creu-button--md',
  lg: 'creu-button--lg',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'bordered',
    size,
    loading = false,
    leading,
    trailing,
    disabled,
    className,
    children,
    type = 'button',
    ...rest
  },
  ref,
) {
  // Size: own prop > group context > "md".
  const group = useContext(ButtonGroupContext);
  const resolvedSize = size ?? group.size ?? 'md';

  const classes = ['creu-button', variantClass[variant], sizeClass[resolvedSize]];
  if (className) classes.push(className);

  return (
    <button
      ref={ref}
      type={type}
      className={classes.join(' ')}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      {...rest}
    >
      {leading ? <span className="creu-button__icon">{leading}</span> : null}
      {children != null && children !== false ? (
        <span className="creu-button__label">{children}</span>
      ) : null}
      {loading ? (
        <span className="creu-button__loader" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
      ) : null}
      {!loading && trailing ? <span className="creu-button__icon">{trailing}</span> : null}
    </button>
  );
});

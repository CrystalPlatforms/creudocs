// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useContext } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import './FloatingActionButton.css';

export interface FloatingActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Action icon. */
  children: ReactNode;
  /** Accessible name (aria-label). The FAB carries only an icon, so it is required. */
  label: string;
  /** Style — same as Button. Defaults to "accent". */
  variant?: ButtonVariant;
  /** Size. Defaults to "md". */
  size?: ButtonSize;
  /** Pins the FAB to the bottom-right corner of the window, above the page content. */
  fixed?: boolean;
}

const variantClass: Record<ButtonVariant, string> = {
  bordered: 'creu-fab--bordered',
  accent: 'creu-fab--accent',
  plain: 'creu-fab--plain',
  destructive: 'creu-fab--destructive',
};

const sizeClass: Record<ButtonSize, string> = {
  sm: 'creu-fab--sm',
  md: 'creu-fab--md',
  lg: 'creu-fab--lg',
};

export const FloatingActionButton = forwardRef<HTMLButtonElement, FloatingActionButtonProps>(
  function FloatingActionButton(
    {
      label,
      variant = 'accent',
      size,
      fixed = false,
      disabled,
      className,
      children,
      type = 'button',
      ...rest
    },
    ref,
  ) {
    const group = useContext(ButtonGroupContext);
    const resolvedSize = size ?? group.size ?? 'md';

    const classes = [
      'creu-fab',
      variantClass[variant],
      sizeClass[resolvedSize],
      fixed ? 'creu-fab--fixed' : '',
    ];
    if (className) classes.push(className);

    return (
      <button
        ref={ref}
        type={type}
        className={classes.join(' ')}
        aria-label={label}
        title={label}
        disabled={disabled}
        {...rest}
      >
        {children}
      </button>
    );
  },
);

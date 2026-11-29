// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, isValidElement, useEffect, useState } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './IconButton.css';

export type IconButtonVariant = 'bordered' | 'accent' | 'plain' | 'destructive';
export type IconButtonSize = 'sm' | 'md' | 'lg';
export type IconButtonShape = 'square' | 'circle';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon — a single element, usually an SVG. */
  children: ReactNode;
  /** Accessible name (aria-label). The icon carries no text, so it is required. */
  label: string;
  /** Button style. Defaults to "bordered". */
  variant?: IconButtonVariant;
  /** Size. Defaults to "md". */
  size?: IconButtonSize;
  /** Shape: square or round. Defaults to "square". */
  shape?: IconButtonShape;
  /** Shows a spinner and blocks clicks. */
  loading?: boolean;
}

const variantClass: Record<IconButtonVariant, string> = {
  bordered: 'creu-icon-button--bordered',
  accent: 'creu-icon-button--accent',
  plain: 'creu-icon-button--plain',
  destructive: 'creu-icon-button--destructive',
};

const sizeClass: Record<IconButtonSize, string> = {
  sm: 'creu-icon-button--sm',
  md: 'creu-icon-button--md',
  lg: 'creu-icon-button--lg',
};

/** Duration of the blur-out phase in ms — must match --creu-duration-fast in IconButton.css. */
const SWAP_OUT_MS = 100;

/** Icon identity: element type + key. Changing this value triggers the swap animation,
    so two different icons should differ in type or in key.
    Component types (including Tabler's forwardRef components) are told apart via a WeakMap —
    String(type) would yield "[object Object]" for every icon and the animation would never fire. */
const typeIds = new WeakMap<object, number>();
let typeCounter = 0;

const iconId = (node: ReactNode): string => {
  if (!isValidElement(node)) return String(node);
  const { type, key } = node;
  let typeId: string;
  if (typeof type === 'string') {
    typeId = type;
  } else if (typeof type === 'symbol') {
    typeId = String(type);
  } else {
    let id = typeIds.get(type);
    if (id === undefined) {
      id = typeCounter++;
      typeIds.set(type, id);
    }
    typeId = String(id);
  }
  return `${typeId}#${String(key ?? '')}`;
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    label,
    variant = 'bordered',
    size = 'md',
    shape = 'square',
    loading = false,
    disabled,
    className,
    children,
    type = 'button',
    ...rest
  },
  ref,
) {
  const nextId = iconId(children);
  const [current, setCurrent] = useState({ id: nextId, node: children });
  const [leaving, setLeaving] = useState<ReactNode>(null);

  // Icon change: the current icon moves into the "leaving" state (blur-out) and is
  // removed after SWAP_OUT_MS. The new one enters with blur-in, delayed by that phase.
  if (nextId !== current.id) {
    setLeaving(current.node);
    setCurrent({ id: nextId, node: children });
  }

  useEffect(() => {
    if (leaving == null) return undefined;
    const timer = window.setTimeout(() => setLeaving(null), SWAP_OUT_MS);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  const classes = [
    'creu-icon-button',
    variantClass[variant],
    sizeClass[size],
    `creu-icon-button--${shape}`,
  ];
  if (className) classes.push(className);

  return (
    <button
      ref={ref}
      type={type}
      className={classes.join(' ')}
      aria-label={label}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <span className="creu-icon-button__loader" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
      ) : (
        <span className="creu-icon-button__icon">
          {leaving != null ? (
            <span className="creu-icon-button__swap creu-icon-button__swap--out" aria-hidden="true">
              {leaving}
            </span>
          ) : null}
          <span key={current.id} className="creu-icon-button__swap creu-icon-button__swap--in">
            {current.node}
          </span>
        </span>
      )}
    </button>
  );
});

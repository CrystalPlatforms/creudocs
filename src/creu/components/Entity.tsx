// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useState } from 'react';
import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { HitArea } from './hitarea';
import './Entity.css';

export type EntitySize = 'sm' | 'md';

export interface EntityProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** Entity name. */
  name: ReactNode;
  /** Type or kicker — small text above the name, e.g. "Project". */
  kicker?: ReactNode;
  /** Icon inside the tile; the svg gets its size and color from Entity. */
  icon?: ReactNode;
  /** Avatar instead of an icon — rendered without the tile, usually an Avatar. */
  avatar?: ReactNode;
  /** Note next to the name, e.g. an item count or a date. */
  meta?: ReactNode;
  /** Action slot on the right, e.g. an IconButton with a menu. */
  actions?: ReactNode;
  /** Size. Defaults to "md". */
  size?: EntitySize;
  /** URL — the whole entity becomes a link. */
  href?: string;
  /** Click — the whole entity becomes clickable. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Selected state — controlled mode (the entity acts as a toggle). */
  selected?: boolean;
  /** Initial state — uncontrolled mode. */
  defaultSelected?: boolean;
  /** Called when the selection changes. */
  onSelectedChange?: (selected: boolean) => void;
  /** Disables the interactive entity. */
  disabled?: boolean;
  /** Accessible name for the hit area. Defaults to the name when it is text, otherwise "Open". */
  actionLabel?: string;
}

/**
 * Entity — a compact reference card for an object: icon or avatar, type, name,
 * meta, link or actions. A clickable entity stays a div with a stretched, invisible
 * button / link on top, so `actions` can hold other buttons.
 */
export const Entity = forwardRef<HTMLDivElement, EntityProps>(function Entity(
  {
    name,
    kicker,
    icon,
    avatar,
    meta,
    actions,
    size = 'md',
    href,
    onClick,
    selected,
    defaultSelected,
    onSelectedChange,
    disabled = false,
    actionLabel,
    className,
    children,
    ...rest
  },
  ref,
) {
  const [internalSelected, setInternalSelected] = useState(defaultSelected ?? false);
  const selectable = selected !== undefined || onSelectedChange !== undefined || defaultSelected !== undefined;
  const isSelected = selected ?? internalSelected;
  const clickable = href != null || onClick != null || selectable;

  const toggle = () => {
    if (!selectable) return;
    const next = !isSelected;
    setInternalSelected(next);
    onSelectedChange?.(next);
  };

  const handleClick: MouseEventHandler<HTMLElement> = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    toggle();
  };

  // A text name can safely double as the label; a React element cannot.
  const label = actionLabel ?? (typeof name === 'string' ? name : 'Open');

  const classes = ['creu-entity', `creu-entity--${size}`];
  if (isSelected) classes.push('creu-entity--selected');
  if (clickable) classes.push('creu-entity--clickable');
  if (clickable && disabled) classes.push('creu-entity--disabled');
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} data-selected={isSelected || undefined} {...rest}>
      {clickable ? (
        <HitArea
          href={href}
          onClick={handleClick}
          disabled={disabled}
          pressed={selectable ? isSelected : undefined}
          current={href != null && !selectable ? isSelected : undefined}
          label={label}
        />
      ) : null}
      {icon != null ? <span className="creu-entity__icon">{icon}</span> : null}
      {avatar != null ? <span className="creu-entity__avatar">{avatar}</span> : null}
      <span className="creu-entity__text">
        {kicker != null ? <span className="creu-entity__kicker">{kicker}</span> : null}
        <span className="creu-entity__name">{name}</span>
      </span>
      {meta != null ? <span className="creu-entity__meta">{meta}</span> : null}
      {actions != null ? <span className="creu-entity__actions">{actions}</span> : null}
      {children}
    </div>
  );
});

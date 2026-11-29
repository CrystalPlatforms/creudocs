// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useContext, useState } from 'react';
import type { ElementType, HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { ListContext } from './List';
import { HitArea } from './hitarea';
import { IconChevronRight } from './icons';
import './Item.css';

export type ItemSize = 'sm' | 'md' | 'lg';

export interface ItemProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick'> {
  /** Element before the content: an avatar, icon, or thumbnail. */
  leading?: ReactNode;
  /** Row title. */
  title: ReactNode;
  /** Description under the title. */
  description?: ReactNode;
  /** Note beside the title, right-aligned, e.g. a time or status. */
  meta?: ReactNode;
  /** Slot after the content: actions, a switch, buttons. */
  trailing?: ReactNode;
  /** Arrow at the end of the row — signals that the row leads somewhere. */
  chevron?: boolean;
  /** URL — the whole row becomes a link. */
  href?: string;
  /** Click — the whole row becomes clickable. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Selection state — controlled mode (the row acts as a toggle). */
  selected?: boolean;
  /** Initial state — uncontrolled mode. */
  defaultSelected?: boolean;
  /** Called after the selection changes. */
  onSelectedChange?: (selected: boolean) => void;
  /** Disables the row. */
  disabled?: boolean;
  /** Density. Defaults to the List's value, or "md" outside a List. */
  size?: ItemSize;
  /** Accessible name of the hit area. Defaults to the title when it is text, otherwise "Open". */
  actionLabel?: string;
}

/**
 * Item — a single list row: leading, a title with description and meta, trailing.
 * Inside a List it wraps itself in an <li>; outside one it is a plain div.
 * A clickable row stays a div with a stretched, invisible button / link,
 * so the trailing slot can hold other buttons.
 */
export const Item = forwardRef<HTMLElement, ItemProps>(function Item(
  {
    leading,
    title,
    description,
    meta,
    trailing,
    chevron = false,
    href,
    onClick,
    selected,
    defaultSelected,
    onSelectedChange,
    disabled = false,
    size,
    actionLabel,
    className,
    children,
    ...rest
  },
  ref,
) {
  const list = useContext(ListContext);
  const resolvedSize = size ?? list?.size ?? 'md';

  const [internalSelected, setInternalSelected] = useState(defaultSelected ?? false);
  const selectable = selected !== undefined || onSelectedChange !== undefined || defaultSelected !== undefined;
  const isSelected = selected ?? internalSelected;
  const clickable = href != null || onClick != null || selectable;

  // Inside a List the row is an <li>; outside one, a plain div. Cast as in Typography —
  // the union of tags cannot be typed easily with a single ref.
  const Wrapper = (list ? 'li' : 'div') as ElementType;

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

  // A text title can safely become a label; a React element cannot.
  const label = actionLabel ?? (typeof title === 'string' ? title : 'Open');

  const classes = ['creu-item', `creu-item--${resolvedSize}`];
  // "In list" class: the List decides the end rows' radii, a standalone row decides its own.
  if (list) classes.push('creu-item--in-list');
  if (isSelected) classes.push('creu-item--selected');
  if (clickable) classes.push('creu-item--clickable');
  if (clickable && disabled) classes.push('creu-item--disabled');
  if (className) classes.push(className);

  return (
    <Wrapper
      ref={ref}
      className={classes.join(' ')}
      data-selected={isSelected || undefined}
      {...rest}
    >
      <div className="creu-item__root">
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
        {leading != null ? <span className="creu-item__leading">{leading}</span> : null}
        <span className="creu-item__content">
          <span className="creu-item__head">
            <span className="creu-item__title">{title}</span>
            {meta != null ? <span className="creu-item__meta">{meta}</span> : null}
          </span>
          {description != null ? <span className="creu-item__description">{description}</span> : null}
          {children}
        </span>
        {trailing != null ? <span className="creu-item__trailing">{trailing}</span> : null}
        {chevron ? (
          <span className="creu-item__chevron" aria-hidden="true">
            <IconChevronRight />
          </span>
        ) : null}
      </div>
    </Wrapper>
  );
});

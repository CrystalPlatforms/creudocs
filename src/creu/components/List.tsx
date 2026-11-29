// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { Children, createContext, forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import type { ItemSize } from './Item';
import './List.css';

/** List context — tells Item it is inside an <li> and passes down the density. */
export const ListContext = createContext<{ size: ItemSize } | null>(null);

export type ListVariant = 'bordered' | 'raised' | 'inset' | 'plain';
export type ListDivider = 'full' | 'inset' | 'none';

export interface ListProps extends Omit<HTMLAttributes<HTMLUListElement>, 'onChange'> {
  /** Surface look — same as Card. Defaults to "bordered". */
  variant?: ListVariant;
  /** Dividers between rows: full width, inset from leading, or none. Defaults to "full". */
  dividers?: ListDivider;
  /** Row density (used by Items without their own size). Defaults to "md". */
  size?: ItemSize;
  /** Content when the list has no children, e.g. an Empty State. */
  empty?: ReactNode;
  /** Rows — usually Item or ListItem. */
  children?: ReactNode;
}

/**
 * List — a row container (<ul>) for Item, ListItem, or any <li>.
 * Sets dividers, surface, and density; it is not interactive on its own.
 */
export const List = forwardRef<HTMLUListElement, ListProps>(function List(
  { variant = 'bordered', dividers = 'full', size = 'md', empty, className, children, ...rest },
  ref,
) {
  const isEmpty = Children.count(children) === 0;

  const classes = [
    'creu-list',
    `creu-list--${variant}`,
    `creu-list--${size}`,
    `creu-list--dividers-${dividers}`,
  ];
  if (className) classes.push(className);

  return (
    <ListContext.Provider value={{ size }}>
      <ul ref={ref} role="list" className={classes.join(' ')} {...rest}>
        {isEmpty ? (empty != null ? <li className="creu-list__empty">{empty}</li> : null) : children}
      </ul>
    </ListContext.Provider>
  );
});

export interface ListItemProps extends HTMLAttributes<HTMLLIElement> {
  /** Any row content. */
  children?: ReactNode;
}

/** ListItem — a plain list row with padding and a divider, for custom content. */
export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(function ListItem(
  { className, children, ...rest },
  ref,
) {
  const classes = ['creu-list__row'];
  if (className) classes.push(className);

  return (
    <li ref={ref} className={classes.join(' ')} {...rest}>
      {children}
    </li>
  );
});

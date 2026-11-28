import { Children, createContext, forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import type { ItemSize } from './Item';
import './List.css';

/** Kontekst List — mówi Item, że jest w <li>, i przekazuje gęstość. */
export const ListContext = createContext<{ size: ItemSize } | null>(null);

export type ListVariant = 'bordered' | 'raised' | 'inset' | 'plain';
export type ListDivider = 'full' | 'inset' | 'none';

export interface ListProps extends Omit<HTMLAttributes<HTMLUListElement>, 'onChange'> {
  /** Wygląd powierzchni — jak w Card. Domyślnie "bordered". */
  variant?: ListVariant;
  /** Separatory między wierszami: na całą szerokość, z wcięciem od leading albo brak. Domyślnie "full". */
  dividers?: ListDivider;
  /** Gęstość wierszy (Item bez własnego size jej używa). Domyślnie "md". */
  size?: ItemSize;
  /** Treść, gdy lista nie ma dzieci, np. Empty State. */
  empty?: ReactNode;
  /** Wiersze — zwykle Item albo ListItem. */
  children?: ReactNode;
}

/**
 * List — kontener wierszy (<ul>) dla Item, ListItem albo dowolnych <li>.
 * Ustawia separatory, powierzchnię i gęstość; sama w sobie nie jest interaktywna.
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
  /** Dowolna treść wiersza. */
  children?: ReactNode;
}

/** ListItem — zwykły wiersz listy z odstępem i separatorem, do własnej treści. */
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

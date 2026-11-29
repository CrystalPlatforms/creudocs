// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { HTMLAttributes, MouseEventHandler, ReactNode, TdHTMLAttributes, ThHTMLAttributes } from 'react';
import './Table.css';

export type TableVariant = 'bordered' | 'plain';
export type TableSize = 'sm' | 'md' | 'lg';
export type TableColumnAlign = 'start' | 'center' | 'end';
export type TableDividers = 'horizontal' | 'vertical' | 'both' | 'none';

const alignClass: Record<TableColumnAlign, string> = {
  start: '',
  center: 'creu-table__cell--center',
  end: 'creu-table__cell--end',
};

export interface TableProps extends Omit<HTMLAttributes<HTMLTableElement>, 'onChange'> {
  /** Wrapper: framed with a background, or the bare table. Defaults to "bordered". */
  variant?: TableVariant;
  /** Density (cell spacing). Defaults to "md". */
  size?: TableSize;
  /** Dividers. Defaults to "horizontal". */
  dividers?: TableDividers;
  /** Highlights the row on hover. */
  hoverable?: boolean;
  /** Pins the header to the top of the scrollable container. */
  stickyHeader?: boolean;
  /** Max height — the table scrolls inside the wrapper. Without it, height follows the content. */
  maxHeight?: number | string;
}

/**
 * Table — building blocks for a native table: TableHeader / TableBody / TableFooter,
 * TableRow, TableHead, TableCell, TableCaption as children. The <table>
 * semantics stay untouched; the wrapper (frame, rounding, scrolling) is a div around it.
 */
export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  {
    variant = 'bordered',
    size = 'md',
    dividers = 'horizontal',
    hoverable = false,
    stickyHeader = false,
    maxHeight,
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = [
    'creu-table',
    `creu-table--${variant}`,
    `creu-table--${size}`,
    `creu-table--dividers-${dividers}`,
  ];
  if (hoverable) classes.push('creu-table--hoverable');
  if (stickyHeader) classes.push('creu-table--sticky');
  if (className) classes.push(className);

  const frameClasses = ['creu-table__frame', `creu-table__frame--${variant}`];
  if (maxHeight != null) frameClasses.push('creu-table__frame--scroll');

  return (
    <div className={frameClasses.join(' ')} style={maxHeight != null ? { maxHeight } : undefined}>
      <table ref={ref} className={classes.join(' ')} {...rest}>
        {children}
      </table>
    </div>
  );
});

export interface TableCaptionProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
}

/** Table caption — the <caption> element. */
export const TableCaption = forwardRef<HTMLElement, TableCaptionProps>(function TableCaption(
  { className, children, ...rest },
  ref,
) {
  const classes = ['creu-table__caption'];
  if (className) classes.push(className);
  return (
    <caption ref={ref} className={classes.join(' ')} {...rest}>
      {children}
    </caption>
  );
});

export interface TableSectionProps extends HTMLAttributes<HTMLTableSectionElement> {
  children?: ReactNode;
}

/** Header section — <thead>. */
export const TableHeader = forwardRef<HTMLTableSectionElement, TableSectionProps>(function TableHeader(
  { className, children, ...rest },
  ref,
) {
  return (
    <thead ref={ref} className={['creu-table__head', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </thead>
  );
});

/** Body section — <tbody>. */
export const TableBody = forwardRef<HTMLTableSectionElement, TableSectionProps>(function TableBody(
  { className, children, ...rest },
  ref,
) {
  return (
    <tbody ref={ref} className={['creu-table__body', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </tbody>
  );
});

/** Footer — <tfoot>. */
export const TableFooter = forwardRef<HTMLTableSectionElement, TableSectionProps>(function TableFooter(
  { className, children, ...rest },
  ref,
) {
  return (
    <tfoot ref={ref} className={['creu-table__foot', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </tfoot>
  );
});

export interface TableRowProps extends Omit<HTMLAttributes<HTMLTableRowElement>, 'onClick'> {
  /** Selected state — highlights the row and sets aria-selected. */
  selected?: boolean;
  /** Click — makes the row focusable (Enter and Space also trigger it). Clicking a control
   *  inside the row (checkbox, link, button) does not trigger the row action. */
  onClick?: MouseEventHandler<HTMLTableRowElement>;
}

/** Table row — <tr>. */
export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow(
  { selected = false, onClick, className, onKeyDown, tabIndex, ...rest },
  ref,
) {
  const classes = ['creu-table__row'];
  if (selected) classes.push('creu-table__row--selected');
  if (className) classes.push(className);

  return (
    <tr
      ref={ref}
      className={classes.join(' ')}
      data-selected={selected || undefined}
      aria-selected={selected || undefined}
      tabIndex={onClick ? (tabIndex ?? 0) : tabIndex}
      onClick={(event) => {
        // A control inside the row handles its own click; the row action covers the rest of the cell.
        if ((event.target as HTMLElement).closest('input, button, a, label, [role="button"], [role="menuitem"]')) return;
        onClick?.(event);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!onClick || event.defaultPrevented) return;
        // The row is not a button, so Enter and Space must trigger the click manually.
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          (event.currentTarget as HTMLTableRowElement).click();
        }
      }}
      {...rest}
    />
  );
});

export interface TableHeadProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'> {
  /** Text alignment. Defaults to "start". */
  align?: TableColumnAlign;
  /** No wrapping — single-line text with an ellipsis. */
  nowrap?: boolean;
  children?: ReactNode;
}

/** Header cell — <th scope="col">. */
export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(function TableHead(
  { align = 'start', nowrap = false, scope = 'col', className, children, ...rest },
  ref,
) {
  const classes = ['creu-table__head-cell', alignClass[align]];
  if (nowrap) classes.push('creu-table__cell--nowrap');
  if (className) classes.push(className);

  return (
    <th ref={ref} scope={scope} className={classes.filter(Boolean).join(' ')} {...rest}>
      {children}
    </th>
  );
});

export interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'> {
  /** Text alignment. Defaults to "start". Numeric columns work best with "end". */
  align?: TableColumnAlign;
  /** No wrapping. */
  nowrap?: boolean;
  children?: ReactNode;
}

/** Body cell — <td>. */
export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { align = 'start', nowrap = false, className, children, ...rest },
  ref,
) {
  const classes = ['creu-table__cell', alignClass[align]];
  if (nowrap) classes.push('creu-table__cell--nowrap');
  if (className) classes.push(className);

  return (
    <td ref={ref} className={classes.filter(Boolean).join(' ')} {...rest}>
      {children}
    </td>
  );
});

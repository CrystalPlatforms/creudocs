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
  /** Obudowa: z ramką i tłem albo sama tabela. Domyślnie "bordered". */
  variant?: TableVariant;
  /** Gęstość (odstępy w komórkach). Domyślnie "md". */
  size?: TableSize;
  /** Separatory. Domyślnie "horizontal". */
  dividers?: TableDividers;
  /** Podświetla wiersz po najechaniu. */
  hoverable?: boolean;
  /** Przywiera nagłówek do góry kontenera przewijanego. */
  stickyHeader?: boolean;
  /** Maksymalna wysokość — tabela przewija się w obudowie. Bez niej wysokość idzie z treści. */
  maxHeight?: number | string;
}

/**
 * Table — budulec natywnej tabeli: TableHeader / TableBody / TableFooter,
 * TableRow, TableHead, TableCell, TableCaption jako dzieci. Semantyka <table>
 * zostaje nietknięta; obudowa (ramka, zaokrąglenie, przewijanie) to div wokół.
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

/** Podpis tabeli — element <caption>. */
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

/** Sekcja nagłówka — <thead>. */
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

/** Sekcja treści — <tbody>. */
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

/** Stopka — <tfoot>. */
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
  /** Stan zaznaczenia — wyróżnia wiersz i ustawia aria-selected. */
  selected?: boolean;
  /** Klik — wiersz staje się fokusowalny (Enter i Spacja też wywołują). Klik w kontrolkę
   *  wewnątrz wiersza (checkbox, link, przycisk) nie wywołuje akcji wiersza. */
  onClick?: MouseEventHandler<HTMLTableRowElement>;
}

/** Wiersz tabeli — <tr>. */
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
        // Kontrolka wewnątrz wiersza obsługuje swój klik sama; akcja wiersza dotyczy reszty pola.
        if ((event.target as HTMLElement).closest('input, button, a, label, [role="button"], [role="menuitem"]')) return;
        onClick?.(event);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!onClick || event.defaultPrevented) return;
        // Wiersz nie jest przyciskiem, więc Enter i Spacja muszą wywołać klik ręcznie.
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
  /** Wyrównanie tekstu. Domyślnie "start". */
  align?: TableColumnAlign;
  /** Bez zawijania — tekst w jednej linii z wielokropkiem. */
  nowrap?: boolean;
  children?: ReactNode;
}

/** Komórka nagłówka — <th scope="col">. */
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
  /** Wyrównanie tekstu. Domyślnie "start". Kolizja z liczbami działa najlepiej z "end". */
  align?: TableColumnAlign;
  /** Bez zawijania. */
  nowrap?: boolean;
  children?: ReactNode;
}

/** Komórka treści — <td>. */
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

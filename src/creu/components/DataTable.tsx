import { memo, useCallback, useMemo, useRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { Checkbox } from './Checkbox';
import { EmptyState } from './EmptyState';
import { Skeleton } from './Skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './Table';
import type { TableColumnAlign, TableSize, TableVariant } from './Table';
import { IconChevronDown, IconFile } from './icons';
import './DataTable.css';

export interface DataTableColumn<T> {
  /** Klucz kolumny — odczytywane z wiersza, gdy brak render. */
  key: string;
  /** Nagłówek kolumny. */
  header: ReactNode;
  /** Szerokość kolumny — liczba px lub jednostka CSS. */
  width?: number | string;
  /** Wyrównanie. Domyślnie "start". */
  align?: TableColumnAlign;
  /** Bez zawijania. */
  nowrap?: boolean;
  /** Sortowalna — nagłówek staje się przyciskiem. */
  sortable?: boolean;
  /** Wartość do sortowania; domyślnie row[key]. */
  sortValue?: (row: T) => string | number | null | undefined;
  /** Własne renderowanie komórki. */
  render?: (row: T) => ReactNode;
}

export interface DataTableSort {
  key: string;
  direction: 'asc' | 'desc';
}

export type DataTableKey = string | number;

export interface DataTableProps<T>
  extends Omit<HTMLAttributes<HTMLTableElement>, 'onChange' | 'onSelect' | 'rows'> {
  /** Kolumny. */
  columns: DataTableColumn<T>[];
  /** Wiersze — dowolny kształt, czytany przez kolumny. */
  rows: T[];
  /** Klucz wiersza do zaznaczania i listy React. */
  rowKey: (row: T) => DataTableKey;
  /** Sortowanie — tryb kontrolowany; null = bez sortowania. */
  sort?: DataTableSort | null;
  /** Sortowanie na start — tryb niekontrolowany. */
  defaultSort?: DataTableSort | null;
  /** Wywoływane po zmianie sortowania (asc → desc → brak). */
  onSortChange?: (sort: DataTableSort | null) => void;
  /** Kolumna z checkboxami do zaznaczania wierszy. */
  selectable?: boolean;
  /** Zaznaczone klucze — tryb kontrolowany. */
  selected?: DataTableKey[];
  /** Zaznaczone klucze na start — tryb niekontrolowany. */
  defaultSelected?: DataTableKey[];
  /** Wywoływane po zmianie zaznaczenia. */
  onSelectedChange?: (keys: DataTableKey[]) => void;
  /** Stan ładowania — szkieletowe wiersze zamiast treści. */
  loading?: boolean;
  /** Liczba wierszy szkieletu. Domyślnie 5. */
  loadingRows?: number;
  /** Treść, gdy nie ma wierszy. */
  empty?: ReactNode;
  /** Wygląd, gęstość i przewijanie — jak w Table. */
  variant?: TableVariant;
  size?: TableSize;
  stickyHeader?: boolean;
  maxHeight?: number | string;
  /** Strona (od 1) i jej rozmiar —Prezentacyjne cięcie posortowanych wiersży; paginację daje aplikacja. */
  page?: number;
  pageSize?: number;
}

const compareValues = (a: unknown, b: unknown): number => {
  // Puste wartości trafiają na koniec niezależnie od kierunku.
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true });
};

const cellValue = (row: unknown, key: string): ReactNode => {
  const value = (row as Record<string, unknown>)[key];
  if (value == null) return '';
  if (typeof value === 'object') return JSON.stringify(value);
  return value as ReactNode;
};

interface RowProps<T> {
  row: T;
  index: number;
  columns: DataTableColumn<T>[];
  selectable: boolean;
  selected: boolean;
  onToggle: (key: DataTableKey) => void;
  rowKey: (row: T) => DataTableKey;
}

// Wiersz z checkboxami: klik gdziekolwiek przełąka zaznaczenie; sam wiersz nie jest punktem Tab
// (klawiatura obsługuje checkbox), więc tabIndex=-1.
function DataTableRow<T>({ row, index, columns, selectable, selected, onToggle, rowKey }: RowProps<T>) {
  return (
    <TableRow
      selected={selected}
      onClick={selectable ? () => onToggle(rowKey(row)) : undefined}
      tabIndex={selectable ? -1 : undefined}
    >
      {selectable ? (
        <TableCell className="creu-table__select-cell">
          <Checkbox
            size="sm"
            checked={selected}
            onCheckedChange={() => onToggle(rowKey(row))}
            aria-label={`Select row ${index + 1}`}
          />
        </TableCell>
      ) : null}
      {columns.map((column) => (
        <TableCell key={column.key} align={column.align} nowrap={column.nowrap}>
          {column.render ? column.render(row) : cellValue(row, column.key)}
        </TableCell>
      ))}
    </TableRow>
  );
}

// memo: hover i wpisywanie gdzie indziej nie przerysowują setek wierszy, których dane się nie zmieniły.
const MemoRow = memo(DataTableRow) as typeof DataTableRow;

/**
 * DataTable — tabela z danych: sortowanie jednej kolumny (nagłówek-przycisk, aria-sort),
 * zaznaczanie wierszy checkboxami, stany ładowania i pustki, Presentacyjna strona.
 * Do list rzędu kilkuset wierszy; wiersze są spamiętywane.
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  sort,
  defaultSort,
  onSortChange,
  selectable = false,
  selected,
  defaultSelected,
  onSelectedChange,
  loading = false,
  loadingRows = 5,
  empty,
  variant = 'bordered',
  size = 'md',
  stickyHeader = false,
  maxHeight,
  page,
  pageSize,
  className,
  ...rest
}: DataTableProps<T>) {
  const [internalSort, setInternalSort] = useState<DataTableSort | null>(defaultSort ?? null);
  const [internalSelected, setInternalSelected] = useState<DataTableKey[]>(defaultSelected ?? []);
  const activeSort = sort === undefined ? internalSort : sort;
  const selectedKeys = selected ?? internalSelected;

  const cycleSort = (key: string) => {
    let next: DataTableSort | null;
    if (activeSort?.key !== key) next = { key, direction: 'asc' };
    else if (activeSort.direction === 'asc') next = { key, direction: 'desc' };
    else next = null;
    if (sort === undefined) setInternalSort(next);
    onSortChange?.(next);
  };

  const sortedRows = useMemo(() => {
    if (!activeSort) return rows;
    const column = columns.find((entry) => entry.key === activeSort.key);
    if (!column) return rows;
    const value = column.sortValue ?? ((row: T) => (row as Record<string, unknown>)[column.key] as string | number | null | undefined);
    const direction = activeSort.direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => compareValues(value(a), value(b)) * direction);
  }, [rows, columns, activeSort]);

  const pageRows = useMemo(() => {
    if (pageSize == null) return sortedRows;
    const start = (Math.max(1, page ?? 1) - 1) * pageSize;
    return sortedRows.slice(start, start + pageSize);
  }, [sortedRows, page, pageSize]);

  const pageKeys = useMemo(() => pageRows.map((row) => rowKey(row)), [pageRows, rowKey]);
  const allSelected = pageKeys.length > 0 && pageKeys.every((key) => selectedKeys.includes(key));
  const someSelected = !allSelected && pageKeys.some((key) => selectedKeys.includes(key));

  // Stabilne callbacki przez refy — wiersze w memo nie przerysowują się przy każdej zmianie stanu rodzica.
  const selectionRef = useRef({ selectedKeys, pageKeys, allSelected, controlled: selected !== undefined, onSelectedChange });
  selectionRef.current = { selectedKeys, pageKeys, allSelected, controlled: selected !== undefined, onSelectedChange };

  const commitSelection = useCallback((next: DataTableKey[]) => {
    const state = selectionRef.current;
    if (!state.controlled) setInternalSelected(next);
    state.onSelectedChange?.(next);
  }, []);

  const toggleKey = useCallback((key: DataTableKey) => {
    const { selectedKeys: current } = selectionRef.current;
    commitSelection(current.includes(key) ? current.filter((entry) => entry !== key) : [...current, key]);
  }, [commitSelection]);

  const toggleAll = useCallback(() => {
    const { selectedKeys: current, pageKeys: keys, allSelected: every } = selectionRef.current;
    commitSelection(every ? current.filter((key) => !keys.includes(key)) : [...new Set([...current, ...keys])]);
  }, [commitSelection]);

  const columnCount = columns.length + (selectable ? 1 : 0);
  const colWidth = (width: number | string | undefined) => (width == null ? undefined : typeof width === 'number' ? `${width}px` : width);

  return (
    <Table
      variant={variant}
      size={size}
      stickyHeader={stickyHeader}
      maxHeight={maxHeight}
      hoverable
      className={['creu-data-table', className].filter(Boolean).join(' ')}
      aria-busy={loading || undefined}
      {...rest}
    >
      <TableHeader>
        <TableRow>
          {selectable ? (
            <TableHead className="creu-table__select-cell">
              <Checkbox
                size="sm"
                checked={allSelected}
                indeterminate={someSelected}
                onCheckedChange={toggleAll}
                disabled={loading || pageKeys.length === 0}
                aria-label="Select all rows on this page"
              />
            </TableHead>
          ) : null}
          {columns.map((column) => {
            const isActive = activeSort?.key === column.key;
            return (
              <TableHead
                key={column.key}
                align={column.align}
                nowrap={column.nowrap}
                style={{ width: colWidth(column.width) }}
                aria-sort={isActive ? (activeSort?.direction === 'asc' ? 'ascending' : 'descending') : column.sortable ? 'none' : undefined}
              >
                {column.sortable ? (
                  <button
                    type="button"
                    className="creu-table__sort"
                    data-state={isActive ? activeSort?.direction : 'none'}
                    onClick={() => cycleSort(column.key)}
                  >
                    <span>{column.header}</span>
                    <span className="creu-table__sort-icon" aria-hidden="true">
                      <IconChevronDown />
                    </span>
                  </button>
                ) : (
                  column.header
                )}
              </TableHead>
            );
          })}
        </TableRow>
      </TableHeader>
      {loading ? (
        <TableBody aria-hidden="true" className="creu-data-table__loading">
          {Array.from({ length: loadingRows }, (_, index) => (
            <TableRow key={index}>
              {selectable ? (
                <TableCell className="creu-table__select-cell">
                  <Skeleton height={16} width={16} />
                </TableCell>
              ) : null}
              {columns.map((column) => (
                <TableCell key={column.key} align={column.align}>
                  <Skeleton height={12} width={`${55 + ((index * 17 + column.key.length * 7) % 40)}%`} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      ) : pageRows.length === 0 ? (
        <TableBody>
          <TableRow>
            <TableCell colSpan={columnCount} className="creu-table__empty-cell">
              {empty ?? (
                <EmptyState size="sm" icon={<IconFile size={16} />} title="No rows" description="Nothing matches the current filters." />
              )}
            </TableCell>
          </TableRow>
        </TableBody>
      ) : (
        <TableBody>
          {pageRows.map((row, index) => {
            const key = rowKey(row);
            return (
              <MemoRow
                key={key}
                row={row}
                rowKey={rowKey}
                index={index}
                columns={columns}
                selectable={selectable}
                selected={selectedKeys.includes(key)}
                onToggle={toggleKey}
              />
            );
          })}
        </TableBody>
      )}
    </Table>
  );
}


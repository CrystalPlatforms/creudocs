// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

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
  /** Column key — read from the row when render is not given. */
  key: string;
  /** Column header. */
  header: ReactNode;
  /** Column width — a px number or a CSS unit. */
  width?: number | string;
  /** Alignment. Defaults to "start". */
  align?: TableColumnAlign;
  /** Disables wrapping. */
  nowrap?: boolean;
  /** Sortable — the header becomes a button. */
  sortable?: boolean;
  /** Value to sort by; defaults to row[key]. */
  sortValue?: (row: T) => string | number | null | undefined;
  /** Custom cell rendering. */
  render?: (row: T) => ReactNode;
}

export interface DataTableSort {
  key: string;
  direction: 'asc' | 'desc';
}

export type DataTableKey = string | number;

export interface DataTableProps<T>
  extends Omit<HTMLAttributes<HTMLTableElement>, 'onChange' | 'onSelect' | 'rows'> {
  /** Columns. */
  columns: DataTableColumn<T>[];
  /** Rows — any shape, read through the columns. */
  rows: T[];
  /** Row key used for selection and the React list. */
  rowKey: (row: T) => DataTableKey;
  /** Sort state — controlled mode; null = no sorting. */
  sort?: DataTableSort | null;
  /** Initial sort — uncontrolled mode. */
  defaultSort?: DataTableSort | null;
  /** Called when the sort changes (asc → desc → none). */
  onSortChange?: (sort: DataTableSort | null) => void;
  /** Column with checkboxes for row selection. */
  selectable?: boolean;
  /** Selected keys — controlled mode. */
  selected?: DataTableKey[];
  /** Initial selected keys — uncontrolled mode. */
  defaultSelected?: DataTableKey[];
  /** Called when the selection changes. */
  onSelectedChange?: (keys: DataTableKey[]) => void;
  /** Loading state — skeleton rows instead of content. */
  loading?: boolean;
  /** Number of skeleton rows. Defaults to 5. */
  loadingRows?: number;
  /** Content shown when there are no rows. */
  empty?: ReactNode;
  /** Appearance, density and scrolling — same as Table. */
  variant?: TableVariant;
  size?: TableSize;
  stickyHeader?: boolean;
  maxHeight?: number | string;
  /** Page (1-based) and page size — presentational slicing of the sorted rows; pagination itself is the app's job. */
  page?: number;
  pageSize?: number;
}

const compareValues = (a: unknown, b: unknown): number => {
  // Empty values sort to the end regardless of direction.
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

// Row with a checkbox: clicking anywhere toggles selection; the row itself is not a Tab stop
// (the checkbox handles the keyboard), so tabIndex=-1.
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

// memo: hovering and typing elsewhere do not re-render hundreds of rows whose data has not changed.
const MemoRow = memo(DataTableRow) as typeof DataTableRow;

/**
 * DataTable — data table: single-column sorting (button header, aria-sort),
 * row selection with checkboxes, loading and empty states, presentational paging.
 * Meant for lists of up to a few hundred rows; rows are memoized.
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

  // Stable callbacks via refs — memoized rows do not re-render on every parent state change.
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


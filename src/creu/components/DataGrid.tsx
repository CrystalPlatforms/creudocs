import { memo, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, MouseEvent, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { Checkbox } from './Checkbox';
import { EmptyState } from './EmptyState';
import { Skeleton } from './Skeleton';
import type { DataTableSort } from './DataTable';
import { IconChevronDown, IconFile } from './icons';
import './DataGrid.css';

export type GridKey = string | number;
export type GridAlign = 'start' | 'center' | 'end';

export interface DataGridColumn<T> {
  /** Klucz kolumny — odczytywane z wiersza, gdy brak render. */
  key: string;
  /** Nagłówek kolumny. */
  header: ReactNode;
  /** Szerokość w px. Domyślnie 160. */
  width?: number;
  /** Najmniejsza / największa szerokość przy zmienianiu. Domyślnie 60 / 480. */
  minWidth?: number;
  maxWidth?: number;
  /** Przypięta kolumna — przykleja się do lewej lub prawej krawędzi. */
  pinned?: 'left' | 'right';
  /** Pozwala zmieniać szerokość. Domyślnie true. */
  resizable?: boolean;
  /** Sortowalna — klik w nagłówek sortuje. */
  sortable?: boolean;
  /** Wyrównanie treści. Domyślnie "start". */
  align?: GridAlign;
  /** Własne renderowanie komórki. */
  render?: (row: T) => ReactNode;
}

export interface DataGridProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'onScroll' | 'onChange' | 'rows'> {
  /** Kolumny w kolejności startowej. */
  columns: DataGridColumn<T>[];
  /** Wiersze — dowolny kształt; tylko widoczne trafiają do DOM. */
  rows: T[];
  /** Stały klucz wiersza (z danych, nie z indeksu po sortowaniu). */
  rowKey: (row: T) => GridKey;
  /** Wysokość wiersza w px — stała, aby wirtualizacja była przewidywalna. Domyślnie 40. */
  rowHeight?: number;
  /** Wysokość siatki (z nagłówkiem) — liczba px lub jednostka CSS. Domyślnie 400. */
  height?: number | string;
  /** Zapas wierszy renderowanych poza widocznym obszarem. Domyślnie 6. */
  overscan?: number;
  /** Sortowanie — jak w DataTable; kontrolowane, niekontrolowane albo brak. */
  sort?: DataTableSort | null;
  defaultSort?: DataTableSort | null;
  onSortChange?: (sort: DataTableSort | null) => void;
  /** Zaznaczanie: jeden wiersz albo wiele (kolumna checkboxów). Domyślnie brak. */
  selectionMode?: 'single' | 'multiple';
  selected?: GridKey[];
  defaultSelected?: GridKey[];
  onSelectedChange?: (keys: GridKey[]) => void;
  /** Klik w wiersz (także Enter na fokusowanej komórce). */
  onRowClick?: (row: T, index: number) => void;
  /** Stan ładowania — szkielet nad siatką. */
  loading?: boolean;
  /** Treść, gdy nie ma wierszy. */
  empty?: ReactNode;
  /** Nowa kolejność kluczy kolumn (grupy przypięte zostają na swoich miejscach). */
  onColumnOrderChange?: (keys: string[]) => void;
  /** Zmiana szerokości kolumny. */
  onColumnResize?: (key: string, width: number) => void;
  'aria-label'?: string;
}

const DEFAULT_WIDTH = 160;
const MIN_WIDTH = 60;
const MAX_WIDTH = 480;
const SELECT_COLUMN_WIDTH = 44;
const KEY_RESIZE_STEP = 16;
const REORDER_THRESHOLD_PX = 6;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

const compareValues = (a: unknown, b: unknown): number => {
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

interface PinInfo {
  side: 'left' | 'right';
  offset: number;
}

interface GridRowProps<T> {
  row: T;
  rowKey: GridKey;
  index: number;
  rowHeight: number;
  columns: DataGridColumn<T>[];
  widths: Record<string, number>;
  pins: Record<string, PinInfo>;
  lastLeftPin: string | null;
  firstRightPin: string | null;
  selectable: boolean;
  selected: boolean;
  /** Tryb zaznaczania — klik w komórkę zaznacza (single) albo przełąka (multiple) wiersz. */
  selectionMode: DataGridProps<T>["selectionMode"];
  /** Kolumna checkboxów trzyma się lewej krawędzi, gdy siatka ma przypięte kolumny. */
  pinSelect: boolean;
  /** Indeks kolumny (w kolejności wyświetlania) z fokusem, -1 gdy brak. */
  focusedCol: number;
  /** Kolumna będąca punktem Tab, -1 gdy ten wiersz nie ma punktu Tab. */
  tabCol: number;
  onFocusCell: (rowIndex: number, colIndex: number) => void;
  onToggle: (key: GridKey) => void;
  onActivate: (rowIndex: number) => void;
}

function GridRow<T>({
  row,
  rowKey,
  index,
  rowHeight,
  columns,
  widths,
  pins,
  lastLeftPin,
  firstRightPin,
  selectable,
  selected,
  selectionMode,
  pinSelect,
  focusedCol,
  tabCol,
  onFocusCell,
  onToggle,
  onActivate,
}: GridRowProps<T>) {
  const columnOffset = selectable ? 1 : 0;

  return (
    <div
      role="row"
      aria-rowindex={index + 1}
      aria-selected={selected || undefined}
      className="creu-datagrid__row"
      data-selected={selected || undefined}
      style={{ top: index * rowHeight, height: rowHeight }}
      onClick={(event: MouseEvent<HTMLDivElement>) => {
        const cell = (event.target as HTMLElement).closest<HTMLElement>('[role="gridcell"]');
        if (cell?.dataset.colIndex == null || (event.target as HTMLElement).closest('input, button, a, label')) return;
        onFocusCell(index, Number(cell.dataset.colIndex));
        // Klik w komórkę zaznacza (single) albo przełąka (multiple) wiersz; checkbox robi to samo.
        if (selectionMode) onToggle(rowKey);
      }}
      onDoubleClick={() => onActivate(index)}
    >
      {selectable ? (
        <div
          role="gridcell"
          aria-colindex={1}
          aria-selected={selected}
          tabIndex={tabCol === 0 ? 0 : -1}
          data-grid-focus={focusedCol === 0 || undefined}
          onFocus={() => onFocusCell(index, 0)}
          className={['creu-datagrid__cell', 'creu-datagrid__cell--select', pinSelect ? 'creu-datagrid__cell--pin-left' : ''].filter(Boolean).join(' ')}
          style={{ flexBasis: SELECT_COLUMN_WIDTH, left: pinSelect ? 0 : undefined }}
        >
          <Checkbox
            size="sm"
            checked={selected}
            onCheckedChange={() => onToggle(rowKey)}
            aria-label={`Select row ${index + 1}`}
          />
        </div>
      ) : null}
      {columns.map((column, columnIndex) => {
        const displayIndex = columnIndex + columnOffset;
        const pin = pins[column.key];
        const isFocused = focusedCol === displayIndex;
        // Ostatnia kolumna zabiera wolne miejsce, żeby wiersz nie kończył się pustym pasem.
        const isLast = columnIndex === columns.length - 1;
        const classes = ['creu-datagrid__cell', `creu-datagrid__cell--${column.align ?? 'start'}`];
        if (pin) classes.push(`creu-datagrid__cell--pin-${pin.side}`);
        if (pin?.side === 'left' && column.key === lastLeftPin) classes.push('creu-datagrid__cell--pin-shadow-right');
        if (pin?.side === 'right' && column.key === firstRightPin) classes.push('creu-datagrid__cell--pin-shadow-left');
        return (
          <div
            key={column.key}
            role="gridcell"
            aria-colindex={displayIndex + 1}
            aria-selected={selected || undefined}
            tabIndex={tabCol === displayIndex ? 0 : -1}
            data-grid-focus={isFocused || undefined}
            data-col-index={displayIndex}
            onFocus={() => onFocusCell(index, displayIndex)}
            className={classes.join(' ')}
            style={{
              flexBasis: widths[column.key] ?? DEFAULT_WIDTH,
              flexGrow: isLast ? 1 : 0,
              left: pin?.side === 'left' ? pin.offset : undefined,
              right: pin?.side === 'right' ? pin.offset : undefined,
            }}
          >
            <span className="creu-datagrid__cell-content">
              {column.render ? column.render(row) : cellValue(row, column.key)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// memo: zmiana fokusu lub hover przerysowuje tylko wiersz, którego dotyczy.
const MemoRow = memo(GridRow) as unknown as <T>(props: GridRowProps<T>) => React.JSX.Element | null;

/**
 * DataGrid — wirtualizowana siatka: w DOM są tylko widoczne wiersze (+ zapas),
 * zmiana szerokości i kolejności kolumn, przypinanie, przyklejony nagłówek,
 * nawigacja klawiaturą wg WAI-ARIA grid (roving tabindex) i zaznaczanie wierszy.
 */
export function DataGrid<T>({
  columns,
  rows,
  rowKey,
  rowHeight = 40,
  height = 400,
  overscan = 6,
  sort,
  defaultSort,
  onSortChange,
  selectionMode,
  selected,
  defaultSelected,
  onSelectedChange,
  onRowClick,
  loading = false,
  empty,
  onColumnOrderChange,
  onColumnResize,
  className,
  onKeyDown,
  'aria-label': ariaLabel = 'Data grid',
  ...rest
}: DataGridProps<T>) {
  const gridId = useId();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const headerRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Kolejność logiczna kolumn i szerokości — stan lokalny, inicjowany z propsów.
  const [order, setOrder] = useState<string[]>(() => columns.map((column) => column.key));
  const [widths, setWidths] = useState<Record<string, number>>(() =>
    Object.fromEntries(columns.map((column) => [column.key, column.width ?? DEFAULT_WIDTH])),
  );

  const columnsByKey = useMemo(() => new Map(columns.map((column) => [column.key, column])), [columns]);
  // Kolumny usunięte z propsów znikają z kolejności; nowe trafiają na koniec.
  const effectiveOrder = useMemo(
    () => [...order.filter((key) => columnsByKey.has(key)), ...columns.filter((column) => !order.includes(column.key)).map((column) => column.key)],
    [order, columnsByKey, columns],
  );

  const orderedColumns = useMemo(
    () => effectiveOrder.map((key) => columnsByKey.get(key)).filter((column): column is DataGridColumn<T> => column != null),
    [effectiveOrder, columnsByKey],
  );
  // Kolejność wyświetlania: przypięte lewe, środek, przypięte prawe.
  const displayColumns = useMemo(() => {
    const left = orderedColumns.filter((column) => column.pinned === 'left');
    const right = orderedColumns.filter((column) => column.pinned === 'right');
    const middle = orderedColumns.filter((column) => !column.pinned);
    return [...left, ...middle, ...right];
  }, [orderedColumns]);
  const middleKeys = useMemo(() => displayColumns.filter((column) => !column.pinned).map((column) => column.key), [displayColumns]);
  const lastLeftPin = [...displayColumns].reverse().find((column) => column.pinned === 'left')?.key ?? null;
  const hasPinned = displayColumns.some((column) => column.pinned != null);
  const firstRightPin = displayColumns.find((column) => column.pinned === 'right')?.key ?? null;

  // Przesunięcia przypiętych kolumn liczą się z szerokości poprzednich przypiętych.
  const pins = useMemo(() => {
    const result: Record<string, PinInfo> = {};
    let leftOffset = selectableOffset(selectionMode);
    for (const column of displayColumns) {
      if (column.pinned !== 'left') continue;
      result[column.key] = { side: 'left', offset: leftOffset };
      leftOffset += widths[column.key] ?? DEFAULT_WIDTH;
    }
    let rightOffset = 0;
    for (const column of [...displayColumns].reverse()) {
      if (column.pinned !== 'right') continue;
      const width = widths[column.key] ?? DEFAULT_WIDTH;
      result[column.key] = { side: 'right', offset: rightOffset };
      rightOffset += width;
    }
    return result;
  }, [displayColumns, widths, selectionMode]);

  const totalWidth = useMemo(
    () => displayColumns.reduce((sum, column) => sum + (widths[column.key] ?? DEFAULT_WIDTH), 0) + selectableOffset(selectionMode),
    [displayColumns, widths, selectionMode],
  );

  // Sortowanie
  const [internalSort, setInternalSort] = useState<DataTableSort | null>(defaultSort ?? null);
  const activeSort = sort === undefined ? internalSort : sort;
  const sortedRows = useMemo(() => {
    if (!activeSort) return rows;
    const direction = activeSort.direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => compareValues((a as Record<string, unknown>)[activeSort.key], (b as Record<string, unknown>)[activeSort.key]) * direction);
  }, [rows, activeSort]);
  const cycleSort = (key: string) => {
    let next: DataTableSort | null;
    if (activeSort?.key !== key) next = { key, direction: 'asc' };
    else if (activeSort.direction === 'asc') next = { key, direction: 'desc' };
    else next = null;
    if (sort === undefined) setInternalSort(next);
    onSortChange?.(next);
  };

  // Zaznaczenie — stabilne callbacki przez ref, żeby wiersze w memo nie przerysowywały się bez potrzeby.
  const [internalSelected, setInternalSelected] = useState<GridKey[]>(defaultSelected ?? []);
  const selectedKeys = selected ?? internalSelected;
  const allKeys = useMemo(() => sortedRows.map(rowKey), [sortedRows, rowKey]);
  const selectionRef = useRef({ selectedKeys, controlled: selected !== undefined, onSelectedChange, allKeys });
  selectionRef.current = { selectedKeys, controlled: selected !== undefined, onSelectedChange, allKeys };
  const selectedSet = useMemo(() => new Set(selectedKeys), [selectedKeys]);
  const allSelected = useMemo(() => allKeys.length > 0 && allKeys.every((key) => selectedSet.has(key)), [allKeys, selectedSet]);
  const someSelected = useMemo(() => !allSelected && allKeys.some((key) => selectedSet.has(key)), [allKeys, selectedSet, allSelected]);
  const commitSelection = useCallback((next: GridKey[]) => {
    const state = selectionRef.current;
    if (!state.controlled) setInternalSelected(next);
    state.onSelectedChange?.(next);
  }, []);
  const toggleKey = useCallback((key: GridKey, mode: 'single' | 'multiple') => {
    const { selectedKeys: current } = selectionRef.current;
    commitSelection(mode === 'single' ? current.includes(key) ? [] : [key] : current.includes(key) ? current.filter((entry) => entry !== key) : [...current, key]);
  }, [commitSelection]);
  const toggleAll = useCallback(() => {
    const { selectedKeys: current, allKeys } = selectionRef.current;
    const all = allKeys.length > 0 && allKeys.every((key) => current.includes(key));
    commitSelection(all ? current.filter((key) => !allKeys.includes(key)) : [...new Set([...current, ...allKeys])]);
  }, [commitSelection]);

  // Wirtualizacja — stanem jest zakres renderowanych wierszy, nie pozycja scrolla,
  // więc przewijanie w obrębie zakresu nie wywołuje renderu.
  const [range, setRange] = useState({ start: 0, end: 0 });
  // Wysokość widocznego obszaru zapamiętana ze scrolla, żeby sterowanie fokusem nie czytało układu.
  const viewportHeightRef = useRef(0);
  const updateRange = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    viewportHeightRef.current = el.clientHeight;
    const first = Math.max(0, Math.floor((el.scrollTop - rowHeight) / rowHeight) - overscan);
    const last = Math.min(sortedRows.length, Math.ceil((el.scrollTop - rowHeight + el.clientHeight) / rowHeight) + overscan);
    setRange((current) => (current.start === first && current.end === last ? current : { start: first, end: last }));
    el.dataset.scrollLeft = el.scrollLeft > 0 ? '' : undefined;
    el.dataset.scrollRight = el.scrollLeft + el.clientWidth < el.scrollWidth - 1 ? '' : undefined;
  }, [rowHeight, overscan, sortedRows.length]);

  useLayoutEffect(() => {
    updateRange();
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => updateRange());
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateRange]);

  useEffect(() => {
    updateRange();
  }, [sortedRows.length, updateRange]);

  // Fokus: komórka (wiersz, kolumna w kolejności wyświetlania) albo nagłówek.
  const [focused, setFocused] = useState<{ row: number; col: number } | null>(null);
  const [focusedHeader, setFocusedHeader] = useState<number | null>(null);

  // Stabilne callbacki dla wierszy (memo): najnowsze dane czytane przez refy.
  const latestRowsRef = useRef(sortedRows);
  latestRowsRef.current = sortedRows;
  const onRowClickRef = useRef(onRowClick);
  onRowClickRef.current = onRowClick;
  const activateRow = useCallback((rowIndex: number) => {
    onRowClickRef.current?.(latestRowsRef.current[rowIndex], rowIndex);
  }, []);
  const selectionModeRef = useRef(selectionMode);
  selectionModeRef.current = selectionMode;
  const toggleRow = useCallback((key: GridKey) => toggleKey(key, selectionModeRef.current ?? 'multiple'), [toggleKey]);

  const focusCell = useCallback((rowIndex: number, colIndex: number) => {
    setFocusedHeader(null);
    const row = clamp(rowIndex, 0, Math.max(0, sortedRows.length - 1));
    // Ta sama komórka → ten sam obiekt stanu, żeby fokus z efektu nie zapętlał się.
    setFocused((current) => (current && current.row === row && current.col === colIndex ? current : { row, col: colIndex }));
  }, [sortedRows.length]);

  // Po zmianie fokusu przenosimy go do DOM i przewijamy komórkę w widok. Gdy wiersz jest poza
  // renderowanym zakresem, tylko ustawiamy scrollTop — zdarzenie scrolla aktualizuje zakres
  // i ten efekt odpala się ponownie (zakres jest w zależnościach).
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el || !focused || sortedRows.length === 0) return;
    const cell = el.querySelector<HTMLElement>('[data-grid-focus="true"]');
    if (cell) {
      cell.focus({ preventScroll: true });
      cell.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      return;
    }
    const top = rowHeight + focused.row * rowHeight;
    const bottom = top + rowHeight;
    const viewTop = el.scrollTop + rowHeight;
    const viewBottom = el.scrollTop + (viewportHeightRef.current || bottom);
    if (top < viewTop) el.scrollTop = Math.max(0, top - rowHeight - overscan * rowHeight);
    else if (bottom > viewBottom) el.scrollTop = bottom - (viewportHeightRef.current || bottom) + overscan * rowHeight;
  }, [focused, range, rowHeight, overscan, sortedRows.length]);

  useLayoutEffect(() => {
    if (focusedHeader == null) return;
    scrollRef.current?.querySelector<HTMLElement>(`[data-grid-header-index="${focusedHeader}"]`)?.focus({ preventScroll: true });
  }, [focusedHeader]);

  const colCount = displayColumns.length + selectableOffset(selectionMode);
  const moveFocus = (rowDelta: number, colDelta: number, page = 1) => {
    const base = focused ?? { row: range.start, col: 0 };
    focusCell(base.row + rowDelta * page, base.col + colDelta);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const target = event.target as HTMLElement;
    const inHeader = target.closest('[role="columnheader"]') != null;
    const meta = event.ctrlKey || event.metaKey;

    if (inHeader) {
      const index = Number(target.closest<HTMLElement>('[data-grid-header-index]')?.dataset.gridHeaderIndex);
      const column = displayColumns[index];
      if (!column) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        if (event.shiftKey && column.resizable !== false) {
          const delta = event.key === 'ArrowRight' ? KEY_RESIZE_STEP : -KEY_RESIZE_STEP;
          resizeColumn(column.key, delta, true);
        } else {
          setFocusedHeader(clamp(index + (event.key === 'ArrowRight' ? 1 : -1), 0, displayColumns.length - 1));
        }
      } else if ((event.key === 'Enter' || event.key === ' ') && column.sortable) {
        event.preventDefault();
        cycleSort(column.key);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        focusCell(range.start, index + selectableOffset(selectionMode));
      }
      return;
    }

    if (target.closest('[role="gridcell"]') == null) return;
    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        if (focused && focused.row === 0) setFocusedHeader(focused.col - selectableOffset(selectionMode));
        else moveFocus(-1, 0);
        break;
      case 'ArrowDown':
        event.preventDefault();
        moveFocus(1, 0);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        moveFocus(0, -1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        moveFocus(0, 1);
        break;
      case 'Home':
        event.preventDefault();
        if (meta) focusCell(0, 0);
        else if (focused) setFocused({ row: focused.row, col: 0 });
        break;
      case 'End':
        event.preventDefault();
        if (meta) focusCell(sortedRows.length - 1, colCount - 1);
        else if (focused) setFocused({ row: focused.row, col: colCount - 1 });
        break;
      case 'PageUp':
        event.preventDefault();
        moveFocus(-1, 0, Math.max(1, range.end - range.start - overscan * 2));
        break;
      case 'PageDown':
        event.preventDefault();
        moveFocus(1, 0, Math.max(1, range.end - range.start - overscan * 2));
        break;
      case ' ':
        if (selectionMode && focused) {
          event.preventDefault();
          toggleKey(rowKey(sortedRows[focused.row]), selectionMode);
        }
        break;
      case 'Enter':
        if (focused) {
          event.preventDefault();
          onRowClick?.(sortedRows[focused.row], focused.row);
        }
        break;
      default:
        break;
    }
  };

  // Zmiana szerokości kolumny — z klawiatury (przyrost) lub przeciągania.
  const resizeColumn = (key: string, delta: number, relative: boolean) => {
    const column = columnsByKey.get(key);
    const min = column?.minWidth ?? MIN_WIDTH;
    const max = column?.maxWidth ?? MAX_WIDTH;
    setWidths((current) => {
      const next = clamp(relative ? (current[key] ?? DEFAULT_WIDTH) + delta : delta, min, max);
      if (next === current[key]) return current;
      onColumnResize?.(key, next);
      return { ...current, [key]: next };
    });
  };

  const resizeDrag = useRef<{ key: string; startX: number; startWidth: number } | null>(null);
  const [resizingKey, setResizingKey] = useState<string | null>(null);

  const onResizerPointerDown = (event: ReactPointerEvent<HTMLSpanElement>, key: string) => {
    event.preventDefault();
    event.stopPropagation();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Bez aktywnego wskaźnika gest po prostu nie ruszy.
    }
    resizeDrag.current = { key, startX: event.clientX, startWidth: widths[key] ?? DEFAULT_WIDTH };
    setResizingKey(key);
  };
  const onResizerPointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const drag = resizeDrag.current;
    if (!drag) return;
    resizeColumn(drag.key, drag.startWidth + event.clientX - drag.startX, false);
  };
  const onResizerPointerUp = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (!resizeDrag.current) return;
    resizeDrag.current = null;
    setResizingKey(null);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  // Przeciąganie nagłówka zmienia kolejność w grupie nieprzypiętych kolumn.
  // Prostokąty nagłówków czytane raz, na starcie gestu — nie na klatkę.
  const reorderDrag = useRef<{ key: string; startX: number; rects: { key: string; left: number; width: number }[]; to: number } | null>(null);
  const [reorderTarget, setReorderTarget] = useState<string | null>(null);

  const onHeaderPointerDown = (event: ReactPointerEvent<HTMLDivElement>, key: string) => {
    if (event.button !== 0) return;
    const column = columnsByKey.get(key);
    if (column?.pinned) return;
    const rects = middleKeys.map((k) => {
      const rect = headerRefs.current[k]?.getBoundingClientRect();
      return { key: k, left: rect?.left ?? 0, width: rect?.width ?? 0 };
    });
    reorderDrag.current = { key, startX: event.clientX, rects, to: middleKeys.indexOf(key) };
  };
  const onHeaderPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = reorderDrag.current;
    if (!drag) return;
    if (Math.abs(event.clientX - drag.startX) < REORDER_THRESHOLD_PX && reorderTarget == null) return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Bez przechwycenia gest może się urwać — kolejność zostanie bez zmian.
    }
    let to = 0;
    for (let i = 0; i < drag.rects.length; i += 1) {
      const rect = drag.rects[i];
      if (event.clientX > rect.left + rect.width / 2) to = i + 1;
    }
    drag.to = Math.min(to, drag.rects.length);
    const targetKey = middleKeys[drag.to] ?? null;
    setReorderTarget((current) => (current === targetKey ? current : targetKey));
  };
  const onHeaderPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = reorderDrag.current;
    reorderDrag.current = null;
    setReorderTarget(null);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (!drag || drag.to === middleKeys.indexOf(drag.key) || drag.to === middleKeys.indexOf(drag.key) + 1) return;
    const nextMiddle = middleKeys.filter((key) => key !== drag.key);
    nextMiddle.splice(drag.to > middleKeys.indexOf(drag.key) ? drag.to - 1 : drag.to, 0, drag.key);
    // Składamy pełną kolejność: przypięte trzymają swoje miejsca w oryginalnej liście.
    const nextOrder: string[] = [];
    const left = effectiveOrder.filter((key) => columnsByKey.get(key)?.pinned === 'left');
    const right = effectiveOrder.filter((key) => columnsByKey.get(key)?.pinned === 'right');
    const merged = [...left, ...nextMiddle, ...right];
    for (const key of merged) if (!nextOrder.includes(key)) nextOrder.push(key);
    setOrder(nextOrder);
    onColumnOrderChange?.(nextOrder);
  };

  const visibleCount = Math.max(0, range.end - range.start);
  // Punkt Tab: fokusowana komórka, a gdy poza renderowanym zakresem albo brak fokusu — pierwsza widoczna.
  const focusedRendered = focused != null && focused.row >= range.start && focused.row < range.end;
  const tabStop = (focusedRendered ? focused : null) ?? (visibleCount > 0 ? { row: range.start, col: 0 } : null);

  return (
    <div
      className={['creu-datagrid', className].filter(Boolean).join(' ')}
      role="grid"
      aria-rowcount={sortedRows.length}
      aria-colcount={colCount}
      aria-label={ariaLabel}
      aria-multiselectable={selectionMode === 'multiple' || undefined}
      aria-busy={loading || undefined}
      aria-describedby={gridId + '-instructions'}
      data-resizing={resizingKey != null || undefined}
      data-reordering={reorderTarget != null || undefined}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      <div
        ref={scrollRef}
        className="creu-datagrid__scroll"
        style={{ height }}
        onScroll={updateRange}
      >
        <div
          role="row"
          className="creu-datagrid__header-row"
          style={{ width: totalWidth, minWidth: '100%', height: rowHeight }}
        >
          {selectionMode === 'multiple' ? (
            <div
              role="columnheader"
              aria-colindex={1}
              className={['creu-datagrid__header', 'creu-datagrid__cell--select', hasPinned ? 'creu-datagrid__header--pin-left' : ''].filter(Boolean).join(' ')}
              style={{ flexBasis: SELECT_COLUMN_WIDTH, left: hasPinned ? 0 : undefined }}
            >
              <Checkbox size="sm" checked={allSelected} indeterminate={someSelected} onCheckedChange={toggleAll} disabled={loading || sortedRows.length === 0} aria-label="Select all rows" />
            </div>
          ) : null}
          {displayColumns.map((column, index) => {
            const isActive = activeSort?.key === column.key;
            const width = widths[column.key] ?? DEFAULT_WIDTH;
            const pin = pins[column.key];
            const classes = ['creu-datagrid__header', `creu-datagrid__header--${column.align ?? 'start'}`];
            if (pin) classes.push(`creu-datagrid__header--pin-${pin.side}`);
            if (pin?.side === 'left' && column.key === lastLeftPin) classes.push('creu-datagrid__header--pin-shadow-right');
            if (pin?.side === 'right' && column.key === firstRightPin) classes.push('creu-datagrid__header--pin-shadow-left');
            if (column.sortable) classes.push('creu-datagrid__header--sortable');
            if (reorderTarget === column.key) classes.push('creu-datagrid__header--drop-target');
            return (
              <div
                key={column.key}
                ref={(node) => {
                  headerRefs.current[column.key] = node;
                }}
                role="columnheader"
                aria-colindex={index + selectableOffset(selectionMode) + 1}
                aria-sort={isActive ? (activeSort?.direction === 'asc' ? 'ascending' : 'descending') : column.sortable ? 'none' : undefined}
                tabIndex={focusedHeader === index ? 0 : -1}
                data-grid-header-index={index}
                className={classes.join(' ')}
                style={{ flexBasis: width, flexGrow: index === displayColumns.length - 1 ? 1 : 0, left: pin?.side === 'left' ? pin.offset : undefined, right: pin?.side === 'right' ? pin.offset : undefined }}
                onPointerDown={(event) => onHeaderPointerDown(event, column.key)}
                onPointerMove={onHeaderPointerMove}
                onPointerUp={onHeaderPointerUp}
                onPointerCancel={onHeaderPointerUp}
                onFocus={() => {
                  setFocusedHeader(index);
                  setFocused(null);
                }}
                onClick={() => {
                  if (column.sortable) cycleSort(column.key);
                }}
              >
                <span className="creu-datagrid__header-label">{column.header}</span>
                {column.sortable ? (
                  <span className="creu-datagrid__sort-icon" data-state={isActive ? activeSort?.direction : 'none'} aria-hidden="true">
                    <IconChevronDown />
                  </span>
                ) : null}
                {column.resizable !== false ? (
                  <span
                    role="presentation"
                    className="creu-datagrid__resizer"
                    data-active={resizingKey === column.key || undefined}
                    onPointerDown={(event) => onResizerPointerDown(event, column.key)}
                    onPointerMove={onResizerPointerMove}
                    onPointerUp={onResizerPointerUp}
                    onPointerCancel={onResizerPointerUp}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
        <div role="rowgroup" className="creu-datagrid__body" style={{ height: sortedRows.length * rowHeight, minWidth: totalWidth }}>
          {loading
            ? null
            : sortedRows.slice(range.start, range.end).map((row, offset) => {
                const index = range.start + offset;
                const key = rowKey(row);
                return (
                  <MemoRow
                    key={key}
                    row={row}
                    rowKey={key}
                    index={index}
                    rowHeight={rowHeight}
                    columns={displayColumns}
                    widths={widths}
                    pins={pins}
                    lastLeftPin={lastLeftPin}
                    firstRightPin={firstRightPin}
                    selectable={selectionMode === 'multiple'}
                    pinSelect={hasPinned}
                    selected={selectionMode ? selectedSet.has(key) : false}
                    selectionMode={selectionMode}
                    focusedCol={focused?.row === index ? focused.col : -1}
                    tabCol={tabStop?.row === index ? tabStop.col : -1}
                    onFocusCell={focusCell}
                    onToggle={toggleRow}
                    onActivate={activateRow}
                  />
                );
              })}
        </div>
        {loading ? (
          <div className="creu-datagrid__loading" aria-hidden="true">
            {Array.from({ length: Math.max(1, Math.min(visibleCount || 6, 10)) }, (_, index) => (
              <div key={index} className="creu-datagrid__skeleton-row" style={{ top: rowHeight + index * rowHeight, height: rowHeight }}>
                {displayColumns.map((column, columnIndex) => (
                  <span key={column.key} className="creu-datagrid__cell" style={{ flexBasis: widths[column.key] ?? DEFAULT_WIDTH }}>
                    <Skeleton height={12} width={`${40 + ((index * 13 + columnIndex * 23) % 45)}%`} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        ) : sortedRows.length === 0 ? (
          <div className="creu-datagrid__empty">
            {empty ?? <EmptyState size="sm" icon={<IconFile size={16} />} title="No rows" description="Nothing to show." />}
          </div>
        ) : null}
      </div>
      {/* Instrukcja klawiatury dla czytników ekranu — poza siatką, żeby nie zaśmiecać nawigacji. */}
      <p id={`${gridId}-instructions`} className="creu-datagrid__sr">
        Arrow keys move between cells. Page Up and Page Down move by page. Home and End go to the first and last column. Ctrl or Cmd with Home goes to the first cell. Space selects the row. In a column header, Shift with Left or Right resizes the column and Enter sorts.
      </p>
    </div>
  );
}

/** Szerokość kolumny checkboxów w px albo 0, gdy jej nie ma. */
function selectableOffset(selectionMode: 'single' | 'multiple' | undefined): number {
  return selectionMode === 'multiple' ? SELECT_COLUMN_WIDTH : 0;
}

import { Children, cloneElement, createContext, forwardRef, isValidElement, useId, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, PointerEvent as ReactPointerEvent, ReactElement, ReactNode } from 'react';
import './ResizablePanel.css';

export type ResizableDirection = 'horizontal' | 'vertical';

/** Rozmiary paneli w procentach; suma zawsze 100. */
export type ResizableLayout = number[];

interface PanelConstraints {
  min: number;
  max: number;
}

interface GroupContextValue {
  groupId: string;
  direction: ResizableDirection;
  sizes: number[];
  constraints: PanelConstraints[];
  /** Ustawia nowy układ — raportowanie i zapis w jednym miejscu. */
  commit: (next: number[]) => void;
  /** Rozmiar grupy w px wzdłuż kierunku; czytany raz na gest, nie na klatkę. */
  measureGroup: () => number;
  reset: () => void;
}

const GroupContext = createContext<GroupContextValue | null>(null);

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

const readLayout = (key: string, count: number, constraints: PanelConstraints[]): number[] | null => {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw == null) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== count) return null;
    const sizes = parsed.map((value, index) =>
      typeof value === 'number' && Number.isFinite(value) ? clamp(value, constraints[index].min, constraints[index].max) : NaN,
    );
    return sizes.some((size) => Number.isNaN(size)) ? null : sizes;
  } catch {
    return null;
  }
};

const writeLayout = (key: string, sizes: number[]) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(sizes));
  } catch {
    // Bez dostępu do localStorage układ po prostu nie jest pamiętany.
  }
};

export interface ResizablePanelGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Kierunek: panele obok siebie albo nad sobą. Domyślnie "horizontal". */
  direction?: ResizableDirection;
  /** Układ początkowy w procentach; bez niego z defaultSize paneli, reszta po równo. */
  defaultLayout?: number[];
  /** Wywoływane po każdej zmianie układu (drag, klawiatura, reset). */
  onResize?: (sizes: number[]) => void;
  /** Klucz localStorage do zapamiętania układu; zapis ma pierwszeństwo przed defaultLayout. */
  storageKey?: string;
  /** Panele i uchwyty — ResizablePanel i ResizableHandle jako bezpośrednie dzieci. */
  children?: ReactNode;
}

/**
 * Resizable Panel Group — panele rozdzielane uchwytami. Układ to procenty
 * (suma 100), więc nie zależy od pikseli grupy. Dzieci są czytane statycznie:
 * ResizablePanel i ResizableHandle dostają swój indeks przez cloneElement,
 * bez rejestracji w efekcie.
 */
export const ResizablePanelGroup = forwardRef<HTMLDivElement, ResizablePanelGroupProps>(
  function ResizablePanelGroup(
    { direction = 'horizontal', defaultLayout, onResize, storageKey, className, children, ...rest },
    ref,
  ) {
    const groupId = useId();
    const groupRef = useRef<HTMLDivElement | null>(null);
    // Najnowszy callback dla handlerów gestu, żeby nie trzeba było go memoizować w aplikacji.
    const onResizeRef = useRef(onResize);
    onResizeRef.current = onResize;

    // Panele z dzieci — min/max/default są znane od razu, więc układ liczony jest w pierwszym renderze.
    const panelProps: { min: number; max: number; defaultSize?: number }[] = [];
    Children.forEach(children, (child) => {
      if (isValidElement(child) && child.type === ResizablePanel) {
        const props = child.props as ResizablePanelProps;
        panelProps.push({ min: props.minSize ?? 0, max: props.maxSize ?? 100, defaultSize: props.defaultSize });
      }
    });
    const constraints: PanelConstraints[] = panelProps.map(({ min, max }) => ({
      min: clamp(min, 0, 100),
      max: clamp(max, 0, 100),
    }));

    const computeDefault = (): number[] => {
      const count = panelProps.length;
      if (count === 0) return [];
      if (defaultLayout && defaultLayout.length === count) {
        const sum = defaultLayout.reduce((total, size) => total + size, 0) || 100;
        return defaultLayout.map((size, index) => clamp((size / sum) * 100, constraints[index].min, constraints[index].max));
      }
      const given = panelProps.map((panel) => panel.defaultSize);
      const fixed = given.filter((size): size is number => size != null);
      const rest = (100 - fixed.reduce((total, size) => total + size, 0)) / Math.max(1, count - fixed.length);
      return given.map((size, index) => clamp(size ?? rest, constraints[index].min, constraints[index].max));
    };

    const [initial] = useState<ResizableLayout>(() => {
      const stored = storageKey ? readLayout(storageKey, panelProps.length, constraints) : null;
      return stored ?? computeDefault();
    });
    const [sizes, setSizes] = useState<ResizableLayout>(initial);

    const commit = (next: number[]) => {
      setSizes(next);
      onResizeRef.current?.(next);
      if (storageKey) writeLayout(storageKey, next);
    };

    const measureGroup = () => {
      const rect = groupRef.current?.getBoundingClientRect();
      if (!rect) return 0;
      return direction === 'horizontal' ? rect.width : rect.height;
    };

    // Jeden element: ref przekazany dalej i własny do pomiaru rozmiaru grupy.
    const setGroupRef = (node: HTMLDivElement | null) => {
      groupRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    };

    // Panelom nadajemy numer w kolejności, uchwytom — indeks panelu przed nimi,
    // bo reguluje on ten panel i następny.
    let panelIndex = 0;
    const content = Children.map(children, (child) => {
      if (!isValidElement(child)) return child;
      if (child.type === ResizablePanel) {
        panelIndex += 1;
        return cloneElement(child as ReactElement<ResizablePanelProps>, { index: panelIndex - 1 });
      }
      if (child.type === ResizableHandle) {
        return cloneElement(child as ReactElement<ResizableHandleProps>, { index: panelIndex - 1 });
      }
      return child;
    });

    const value: GroupContextValue = {
      groupId,
      direction,
      sizes,
      constraints,
      commit,
      measureGroup,
      reset: () => commit(initial),
    };

    const classes = ['creu-resizable', `creu-resizable--${direction}`];
    if (className) classes.push(className);

    return (
      <GroupContext.Provider value={value}>
        <div ref={setGroupRef} className={classes.join(' ')} {...rest}>
          {content}
        </div>
      </GroupContext.Provider>
    );
  },
);

export interface ResizablePanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Szerokość (wysokość) panelu w procentach. Bez niej — równy udział w reszcie. */
  defaultSize?: number;
  /** Najmniejszy udział w procentach. Domyślnie 0. */
  minSize?: number;
  /** Największy udział w procentach. Domyślnie 100. */
  maxSize?: number;
  /** Nadawany przez grupę — nie ustawiaj samodzielnie. */
  index?: number;
  /** Treść panelu. */
  children?: ReactNode;
}

/** Panel — rozciąga się według udziału z grupy; treść przewija się w środku. */
export const ResizablePanel = forwardRef<HTMLDivElement, ResizablePanelProps>(function ResizablePanel(
  // minSize / maxSize / defaultSize czyta grupa z propsów; nie mogą trafić na div.
  { index = -1, className, style, children, minSize: _minSize, maxSize: _maxSize, defaultSize: _defaultSize, ...rest },
  ref,
) {
  return (
    <GroupContext.Consumer>
      {(group) => {
        const size = group && index >= 0 ? group.sizes[index] ?? 0 : 100;
        const limits = group && index >= 0 ? group.constraints[index] : null;
        const vertical = group?.direction === 'vertical';

        const classes = ['creu-resizable__panel'];
        if (className) classes.push(className);

        return (
          <div
            ref={ref}
            id={group && index >= 0 ? `${group.groupId}-panel-${index}` : undefined}
            className={classes.join(' ')}
            style={{
              flexBasis: `${size}%`,
              minWidth: limits && !vertical ? `${limits.min}%` : undefined,
              maxWidth: limits && !vertical ? `${limits.max}%` : undefined,
              minHeight: limits && vertical ? `${limits.min}%` : undefined,
              maxHeight: limits && vertical ? `${limits.max}%` : undefined,
              // Style aplikacji dokłada się do układu z grupy, nie zastępuje go.
              ...style,
            }}
            {...rest}
          >
            {children}
          </div>
        );
      }}
    </GroupContext.Consumer>
  );
});

export interface ResizableHandleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Dostępna nazwa uchwytu. Domyślnie "Resize panel". */
  label?: string;
  /** Krok klawiszy strzałek w procentach. Domyślnie 5. */
  step?: number;
  /** Krok Shift + strzałka w procentach. Domyślnie 25. */
  bigStep?: number;
  /** Wyłącza uchwyt. */
  disabled?: boolean;
  /** Nadawany przez grupę — nie ustawiaj samodzielnie. */
  index?: number;
}

/**
 * Uchwyt — separator z role="separator": przeciąganie przez pointer capture,
 * strzałki (Shift — większy krok), Home/End — skrajne położenia, dwuklik — reset.
 */
export const ResizableHandle = forwardRef<HTMLDivElement, ResizableHandleProps>(function ResizableHandle(
  { label = 'Resize panel', step = 5, bigStep = 25, disabled = false, index = -1, className, onKeyDown, ...rest },
  ref,
) {
  const dragRef = useRef<{ start: number; startSizes: number[]; groupSize: number } | null>(null);
  const [active, setActive] = useState(false);

  return (
    <GroupContext.Consumer>
      {(ctx) => {
        const isLast = !ctx || index < 0 || index >= ctx.sizes.length - 1;
        const isDisabled = disabled || isLast;
        const horizontal = ctx?.direction === 'horizontal';

        // Przenosi `delta` procentów z panelu index na index + 1 w granicach ich widełek;
        // reszta paneli zostaje bez zmian, więc suma nadal wynosi 100.
        const apply = (base: number[], delta: number) => {
          if (!ctx || isLast) return;
          const a = base[index];
          const b = base[index + 1];
          const { min: minA, max: maxA } = ctx.constraints[index];
          const { min: minB, max: maxB } = ctx.constraints[index + 1];
          const sum = a + b;
          const nextA = clamp(a + delta, Math.max(minA, sum - maxB), Math.min(maxA, sum - minB));
          const next = [...base];
          next[index] = nextA;
          next[index + 1] = sum - nextA;
          ctx.commit(next);
        };

        const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
          if (isDisabled || !ctx) return;
          // preventDefault gasi zaznaczanie tekstu i focus na klik; uchwyt focusuje się z klawiatury.
          event.preventDefault();
          // Przechwycenie wskaźnika trzyma gest przy uchwycie; bez aktywnego wskaźnika leci wyjątek — ignorujemy.
          try {
            event.currentTarget.setPointerCapture(event.pointerId);
          } catch {
            // Gest pójdzie bez przechwycenia.
          }
          dragRef.current = {
            start: horizontal ? event.clientX : event.clientY,
            startSizes: ctx.sizes,
            groupSize: ctx.measureGroup(),
          };
          setActive(true);
        };

        const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
          const drag = dragRef.current;
          if (!drag || drag.groupSize <= 0) return;
          const position = horizontal ? event.clientX : event.clientY;
          apply(drag.startSizes, ((position - drag.start) / drag.groupSize) * 100);
        };

        const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
          if (!dragRef.current) return;
          dragRef.current = null;
          setActive(false);
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        };

        const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
          onKeyDown?.(event);
          if (event.defaultPrevented || isDisabled || !ctx || isLast) return;
          if (event.key === 'Home' || event.key === 'End') {
            event.preventDefault();
            const sum = ctx.sizes[index] + ctx.sizes[index + 1];
            const { min, max } = ctx.constraints[index];
            const nextLimits = ctx.constraints[index + 1];
            const target = event.key === 'Home' ? Math.max(min, sum - nextLimits.max) : Math.min(max, sum - nextLimits.min);
            apply(ctx.sizes, target - ctx.sizes[index]);
            return;
          }
          const forward = horizontal ? 'ArrowRight' : 'ArrowDown';
          const backward = horizontal ? 'ArrowLeft' : 'ArrowUp';
          let delta: number | null = null;
          if (event.key === forward) delta = event.shiftKey ? bigStep : step;
          else if (event.key === backward) delta = event.shiftKey ? -bigStep : -step;
          if (delta == null) return;
          event.preventDefault();
          apply(ctx.sizes, delta);
        };

        const classes = ['creu-resizable__handle', `creu-resizable__handle--${horizontal ? 'horizontal' : 'vertical'}`];
        if (active) classes.push('creu-resizable__handle--active');
        if (className) classes.push(className);

        // Wartości dla AT to udział panelu przed uchwytem i jego realne widełki.
        const now = isLast ? undefined : Math.round(ctx?.sizes[index] ?? 0);
        const min = isLast ? undefined : Math.round(ctx?.constraints[index].min ?? 0);
        const max = isLast || !ctx ? undefined : Math.round(Math.min(ctx.constraints[index].max, ctx.sizes[index] + ctx.sizes[index + 1] - ctx.constraints[index + 1].min));
        const controls = isLast || !ctx ? undefined : `${ctx.groupId}-panel-${index} ${ctx.groupId}-panel-${index + 1}`;

        return (
          <div
            ref={ref}
            className={classes.join(' ')}
            role="separator"
            tabIndex={isDisabled ? -1 : 0}
            aria-orientation={horizontal ? 'vertical' : 'horizontal'}
            aria-label={label}
            aria-controls={controls}
            aria-valuenow={now}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-disabled={isDisabled || undefined}
            data-active={active || undefined}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onDoubleClick={() => {
              if (!isDisabled) ctx?.reset();
            }}
            onKeyDown={handleKeyDown}
            {...rest}
          >
            <span className="creu-resizable__bar" aria-hidden="true" />
          </div>
        );
      }}
    </GroupContext.Consumer>
  );
});

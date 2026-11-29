// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { Children, cloneElement, createContext, forwardRef, isValidElement, useId, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent, PointerEvent as ReactPointerEvent, ReactElement, ReactNode } from 'react';
import './ResizablePanel.css';

export type ResizableDirection = 'horizontal' | 'vertical';

/** Panel sizes in percent; the sum is always 100. */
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
  /** Applies a new layout — reporting and persistence in one place. */
  commit: (next: number[]) => void;
  /** Group size in px along the direction; read once per gesture, not per frame. */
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
    // Without localStorage access the layout is simply not remembered.
  }
};

export interface ResizablePanelGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Direction: panels side by side or stacked. Defaults to "horizontal". */
  direction?: ResizableDirection;
  /** Initial layout in percent; without it, from the panels' defaultSize, the rest split evenly. */
  defaultLayout?: number[];
  /** Called after every layout change (drag, keyboard, reset). */
  onResize?: (sizes: number[]) => void;
  /** localStorage key for persisting the layout; the stored value takes precedence over defaultLayout. */
  storageKey?: string;
  /** Panels and handles — ResizablePanel and ResizableHandle as direct children. */
  children?: ReactNode;
}

/**
 * Resizable Panel Group — panels separated by handles. The layout is given in
 * percent (sum 100), so it does not depend on the group's pixel size. Children
 * are read statically: ResizablePanel and ResizableHandle get their index via
 * cloneElement, with no registration in an effect.
 */
export const ResizablePanelGroup = forwardRef<HTMLDivElement, ResizablePanelGroupProps>(
  function ResizablePanelGroup(
    { direction = 'horizontal', defaultLayout, onResize, storageKey, className, children, ...rest },
    ref,
  ) {
    const groupId = useId();
    const groupRef = useRef<HTMLDivElement | null>(null);
    // The latest callback for the gesture handlers, so the app does not have to memoize it.
    const onResizeRef = useRef(onResize);
    onResizeRef.current = onResize;

    // Panels from children — min/max/default are known up front, so the layout is computed on the first render.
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

    // One callback: the ref is forwarded and also kept for measuring the group size.
    const setGroupRef = (node: HTMLDivElement | null) => {
      groupRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    };

    // Panels are numbered in order, handles get the index of the panel before them,
    // since a handle resizes that panel and the next one.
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
  /** Panel width (height) in percent. Without it — an equal share of what is left. */
  defaultSize?: number;
  /** Smallest share in percent. Defaults to 0. */
  minSize?: number;
  /** Largest share in percent. Defaults to 100. */
  maxSize?: number;
  /** Assigned by the group — do not set it yourself. */
  index?: number;
  /** Panel content. */
  children?: ReactNode;
}

/** Panel — sized by its share from the group; content scrolls inside. */
export const ResizablePanel = forwardRef<HTMLDivElement, ResizablePanelProps>(function ResizablePanel(
  // minSize / maxSize / defaultSize are read from props by the group; they must not reach the div.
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
              // The app's style is layered on top of the group layout, not replacing it.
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
  /** Accessible name of the handle. Defaults to "Resize panel". */
  label?: string;
  /** Arrow key step in percent. Defaults to 5. */
  step?: number;
  /** Shift + arrow step in percent. Defaults to 25. */
  bigStep?: number;
  /** Disables the handle. */
  disabled?: boolean;
  /** Assigned by the group — do not set it yourself. */
  index?: number;
}

/**
 * Handle — a separator with role="separator": dragging via pointer capture,
 * arrow keys (Shift — larger step), Home/End — extreme positions, double click — reset.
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

        // Moves `delta` percent from panel index to index + 1 within their min/max bounds;
        // the remaining panels stay unchanged, so the sum is still 100.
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
          // preventDefault kills text selection and focus-on-click; the handle is focused from the keyboard.
          event.preventDefault();
          // Pointer capture keeps the gesture attached to the handle; it throws with no active pointer — we ignore that.
          try {
            event.currentTarget.setPointerCapture(event.pointerId);
          } catch {
            // The gesture will proceed without capture.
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

        // The values exposed to AT are the share of the panel before the handle and its actual min/max range.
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

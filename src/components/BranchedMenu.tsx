import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import './BranchedMenu.css';

export interface BranchedMenuChild {
  value: string;
  label: string;
}

export interface BranchedMenuItem {
  /** Only leaf entries navigate; group headers toggle their section. */
  value?: string;
  label: string;
  children?: BranchedMenuChild[];
}

export interface BranchedMenuProps {
  items: BranchedMenuItem[];
  activeValue: string;
  /** Section open on first render; negative means none. */
  defaultOpen?: number;
  onSelect: (value: string) => void;
  color?: string;
  accentColor?: string;
  lineColor?: string;
  width?: number;
  rowHeight?: number;
  indent?: number;
  trunk?: number;
  radius?: number;
  lineWidth?: number;
  fontSize?: number;
  drawDuration?: number;
  foldDuration?: number;
}

const PAD = 6;
const MARKER_HEIGHT = 16;

const toSet = (value: number | number[]): Set<number> =>
  new Set(Array.isArray(value) ? value : value >= 0 ? [value] : []);

export default function BranchedMenu({
  items,
  activeValue,
  defaultOpen = 1,
  onSelect,
  color = '#f5f5f5',
  accentColor = '#f5f5f5',
  lineColor = '#3f3f46',
  width = 240,
  rowHeight = 36,
  indent = 40,
  trunk = 14,
  radius = 10,
  lineWidth = 1.5,
  fontSize = 14,
  drawDuration = 400,
  foldDuration = 300,
}: BranchedMenuProps) {
  const [open, setOpen] = useState(() => toSet(defaultOpen));
  const navRef = useRef<HTMLElement | null>(null);
  const headRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const markerRef = useRef<HTMLSpanElement | null>(null);

  const activeSection = items.findIndex((item) =>
    item.children?.some((child) => child.value === activeValue),
  );
  // Leaf entries (Introduction) sit outside sections; when one is active, the
  // marker parks on its row — same tick, same trunk line as the sections get.
  const activeLeaf = items.findIndex((item) => !item.children && item.value === activeValue);
  const markerRow = activeSection >= 0 ? activeSection : activeLeaf;
  const markerShown = activeSection >= 0 ? open.has(activeSection) : activeLeaf >= 0;

  useLayoutEffect(() => {
    if (activeSection < 0) return;

    setOpen((current) => {
      if (current.has(activeSection)) return current;
      const next = new Set(current);
      next.add(activeSection);
      return next;
    });
  }, [activeSection]);

  useLayoutEffect(() => {
    const placeMarker = (animate: boolean) => {
      const marker = markerRef.current;
      const heading = markerRow >= 0 ? headRefs.current[markerRow] : null;
      if (!marker) return;

      const shouldShow = markerShown && heading;
      if (!animate) marker.style.transition = 'none';
      if (shouldShow) {
        marker.style.top = `${heading.offsetTop + (heading.offsetHeight - MARKER_HEIGHT) / 2}px`;
      }
      marker.toggleAttribute('data-on', Boolean(shouldShow));

      if (!animate) {
        void marker.offsetHeight;
        marker.style.transition = '';
      }
    };

    placeMarker(true);
    if (typeof ResizeObserver === 'undefined' || !navRef.current) return undefined;

    let first = true;
    const observer = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      placeMarker(false);
    });
    observer.observe(navRef.current);
    return () => observer.disconnect();
  }, [markerRow, markerShown, items]);

  const toggle = (index: number) => {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const rightEdge = indent - 8;
  const rowY = (index: number) => PAD + index * rowHeight + rowHeight / 2;
  const branch = (index: number) =>
    `M ${trunk} ${rowY(index) - radius} A ${radius} ${radius} 0 0 0 ${trunk + radius} ${rowY(index)} H ${rightEdge}`;
  const reach = (index: number) =>
    `M ${trunk} 0 V ${rowY(index) - radius} A ${radius} ${radius} 0 0 0 ${trunk + radius} ${rowY(index)} H ${rightEdge}`;
  const pathLength = (index: number) =>
    rowY(index) - radius + (Math.PI * radius) / 2 + (rightEdge - trunk - radius);

  return (
    <nav
      ref={navRef}
      className="branched-menu"
      aria-label="Component navigation"
      style={
        {
          '--bm-w': `${width}px`,
          '--bm-ink': color,
          '--bm-accent': accentColor,
          '--bm-line': lineColor,
          '--bm-font': `${fontSize}px`,
          '--bm-row': `${rowHeight}px`,
          '--bm-indent': `${indent}px`,
          '--bm-line-w': lineWidth,
          '--bm-draw': `${drawDuration}ms`,
          '--bm-fold': `${foldDuration}ms`,
        } as CSSProperties
      }
    >
      <span ref={markerRef} className="branched-menu__marker" aria-hidden="true" />
      {items.map((item, index): ReactNode => {
        const children = item.children;
        const isOpen = children ? open.has(index) : false;
        const active = 'value' in item && item.value === activeValue;
        const bodyHeight = children ? PAD * 2 + children.length * rowHeight : 0;
        const groupId = `branched-menu-group-${index}`;

        return (
          <div
            key={item.value ?? item.label}
            className="branched-menu__section"
            data-open={isOpen ? '' : undefined}
          >
            <button
              ref={(element) => { headRefs.current[index] = element; }}
              type="button"
              className="branched-menu__head"
              aria-expanded={children ? isOpen : undefined}
              aria-controls={children ? groupId : undefined}
              aria-current={active ? 'page' : undefined}
              data-active={active ? '' : undefined}
              onClick={() => (children ? toggle(index) : onSelect(item.value ?? ''))}
            >
              {item.label}
            </button>
            {children ? (
              <div id={groupId} className="branched-menu__body">
                <div className="branched-menu__fold">
                  <div className="branched-menu__tree" style={{ height: bodyHeight }}>
                    <svg
                      className="branched-menu__lines"
                      width={indent}
                      height={bodyHeight}
                      aria-hidden="true"
                    >
                      <path className="branched-menu__base" d={`M ${trunk} 0 V ${rowY(children.length - 1) - radius}`} />
                      {children.map((child, childIndex) => (
                        <path key={`base-${child.value}`} className="branched-menu__base" d={branch(childIndex)} />
                      ))}
                      {children.map((child, childIndex) => (
                        <path
                          key={`reach-${child.value}`}
                          className="branched-menu__reach"
                          d={reach(childIndex)}
                          style={{
                            strokeDasharray: pathLength(childIndex),
                            strokeDashoffset: child.value === activeValue ? 0 : pathLength(childIndex),
                          }}
                        />
                      ))}
                    </svg>
                    {children.map((child) => (
                      <button
                        key={child.value}
                        type="button"
                        className="branched-menu__item"
                        aria-current={child.value === activeValue ? 'page' : undefined}
                        data-active={child.value === activeValue ? '' : undefined}
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => onSelect(child.value)}
                      >
                        <span className="branched-menu__label">{child.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}

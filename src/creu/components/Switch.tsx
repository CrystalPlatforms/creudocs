// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useRef, useState } from 'react';
import type { InputHTMLAttributes, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import './Switch.css';

export type SwitchSize = 'sm' | 'md' | 'lg';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Size. Defaults to "md". */
  size?: SwitchSize;
  /** Called when the state changes — from clicks and from drags. */
  onCheckedChange?: (checked: boolean) => void;
  /** Label next to the switch. */
  children?: ReactNode;
}

const sizeClass: Record<SwitchSize, string> = {
  sm: 'creu-switch--sm',
  md: 'creu-switch--md',
  lg: 'creu-switch--lg',
};

/** How many px the knob travels between edges — must match the CSS
 *  (track width minus borders, padding and knob). */
const TRAVEL: Record<SwitchSize, number> = { sm: 14, md: 18, lg: 22 };

/** Switch — flat track with a border; ON floods it with the accent.
 *  A click toggles natively, and holding drags the knob with the pointer:
 *  dragging it past halfway changes the state, dragging back restores it.
 *  A native checkbox underneath keeps keyboard and form behavior intact. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { size = 'md', checked, defaultChecked = false, onCheckedChange, disabled, className, children, ...rest },
  ref,
) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const controlled = checked !== undefined;
  const isChecked = controlled ? checked : internalChecked;

  const travel = TRAVEL[size];
  const [dragX, setDragX] = useState<number | null>(null);
  const dragRef = useRef<{ startX: number; base: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);

  const commit = (next: boolean) => {
    if (!controlled) setInternalChecked(next);
    onCheckedChange?.(next);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (disabled) return;
    // Reset the click-suppression flag on each new gesture — it must not swallow a plain click.
    suppressClickRef.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { startX: event.clientX, base: isChecked ? travel : 0, moved: false };
    setDragX(isChecked ? travel : 0);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    if (Math.abs(dx) > 3) drag.moved = true;
    setDragX(Math.max(0, Math.min(travel, drag.base + dx)));
  };

  const endDrag = (event: ReactPointerEvent<HTMLSpanElement>, cancelled: boolean) => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    setDragX(null);
    if (cancelled || !drag.moved) return; // a plain click produces a native click on the label
    // After a real drag, the click on release must not toggle a second time.
    suppressClickRef.current = true;
    const dx = event.clientX - drag.startX;
    if (Math.abs(dx) >= travel / 2) commit(dx > 0);
  };

  const classes = ['creu-switch', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <label
      className={classes.join(' ')}
      data-disabled={disabled || undefined}
      onClickCapture={(event) => {
        if (suppressClickRef.current) {
          suppressClickRef.current = false;
          event.preventDefault();
        }
      }}
    >
      <input
        ref={ref}
        type="checkbox"
        className="creu-switch__input"
        checked={isChecked}
        disabled={disabled}
        onChange={(event) => commit(event.target.checked)}
        {...rest}
      />
      <span
        className="creu-switch__track"
        aria-hidden="true"
        data-dragging={dragX != null || undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(event) => endDrag(event, false)}
        onPointerCancel={(event) => endDrag(event, true)}
      >
        <span
          className="creu-switch__knob"
          style={dragX != null ? { transform: `translateX(${dragX}px)` } : undefined}
        />
      </span>
      {children != null && children !== false ? (
        <span className="creu-switch__text">{children}</span>
      ) : null}
    </label>
  );
});

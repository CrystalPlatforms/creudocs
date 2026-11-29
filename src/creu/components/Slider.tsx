// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import './Slider.css';

export interface SliderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Lowest value. Defaults to 0. */
  min?: number;
  /** Highest value. Defaults to 100. */
  max?: number;
  /** Step. Defaults to 1. */
  step?: number;
  /** Value — controlled mode. */
  value?: number;
  /** Initial value — uncontrolled mode. */
  defaultValue?: number;
  /** Called on every change (drag, track click, arrow keys). */
  onValueChange?: (value: number) => void;
  /** Disables the slider. */
  disabled?: boolean;
  /** Label for screen readers. */
  'aria-label'?: string;
}

/** Slider — flat bordered track with an accent fill and a thumb that can be
 *  dragged (pointer capture) or clicked anywhere on the track.
 *  Arrow keys on the thumb step the value; Home/End jump to the ends. */
export const Slider = forwardRef<HTMLDivElement, SliderProps>(function Slider(
  {
    min = 0,
    max = 100,
    step = 1,
    value,
    defaultValue,
    onValueChange,
    disabled,
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState(() => {
    if (defaultValue != null) return defaultValue;
    return min;
  });
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const current = value !== undefined ? value : internalValue;

  const commit = (next: number) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  const clamp = (next: number) => {
    const decimals = (String(step).split('.')[1] ?? '').length;
    const stepped = Math.round((next - min) / step) * step + min;
    return Number(Math.min(max, Math.max(min, stepped)).toFixed(decimals));
  };

  const percent = max === min ? 0 : ((current - min) / (max - min)) * 100;

  const valueFromPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return current;
    const rect = track.getBoundingClientRect();
    const ratio = rect.width === 0 ? 0 : (event.clientX - rect.left) / rect.width;
    return clamp(min + ratio * (max - min));
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    commit(valueFromPointer(event));
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || disabled) return;
    commit(valueFromPointer(event));
  };

  const endDrag = () => setDragging(false);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const bigStep = step * 10;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      commit(clamp(current + step));
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      commit(clamp(current - step));
    } else if (event.key === 'PageUp') {
      event.preventDefault();
      commit(clamp(current + bigStep));
    } else if (event.key === 'PageDown') {
      event.preventDefault();
      commit(clamp(current - bigStep));
    } else if (event.key === 'Home') {
      event.preventDefault();
      commit(min);
    } else if (event.key === 'End') {
      event.preventDefault();
      commit(max);
    }
  };

  const classes = ['creu-slider'];
  if (className) classes.push(className);

  return (
    <div
      ref={ref}
      className={classes.join(' ')}
      data-disabled={disabled || undefined}
      {...rest}
    >
      <div
        ref={trackRef}
        className="creu-slider__track"
        data-dragging={dragging || undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="creu-slider__fill" style={{ width: `${Math.min(100, Math.max(0, percent))}%` }} />
        <button
          type="button"
          role="slider"
          className="creu-slider__thumb"
          style={{ left: `${Math.min(100, Math.max(0, percent))}%` }}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          aria-label={rest['aria-label']}
          disabled={disabled}
          tabIndex={disabled ? -1 : 0}
          onKeyDown={onKeyDown}
        />
      </div>
    </div>
  );
});

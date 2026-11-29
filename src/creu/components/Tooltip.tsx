// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useEffect, useId, useRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './Tooltip.css';

/** Side the label appears from. */
export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Label content. */
  label: ReactNode;
  /** Display side. Defaults to "top". */
  placement?: TooltipPlacement;
  /** Delay before it appears on hover, in ms. Defaults to 300. */
  delay?: number;
  /** Trigger content — usually a button or an icon. */
  children?: ReactNode;
}

/** Tooltip — a short hint label on hover or focus. */
export const Tooltip = function Tooltip({
  label,
  placement = 'top',
  delay = 300,
  children,
  className,
  ...rest
}: TooltipProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => clearTimer, []);

  const show = (withDelay: boolean) => {
    clearTimer();
    if (!withDelay) {
      setOpen(true);
      return;
    }
    timerRef.current = window.setTimeout(() => setOpen(true), delay);
  };

  const hide = () => {
    clearTimer();
    setOpen(false);
  };

  const classes = ['creu-tooltip'];
  if (className) classes.push(className);

  return (
    <span
      ref={wrapperRef}
      className={classes.join(' ')}
      onMouseEnter={() => show(true)}
      onMouseLeave={hide}
      onFocus={() => show(false)}
      onBlur={hide}
      {...rest}
    >
      {children}
      {open ? (
        <span
          role="tooltip"
          id={tooltipId}
          className={`creu-tooltip__bubble creu-tooltip__bubble--${placement}`}
        >
          {label}
        </span>
      ) : null}
    </span>
  );
};

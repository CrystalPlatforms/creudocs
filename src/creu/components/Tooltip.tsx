import { useEffect, useId, useRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './Tooltip.css';

/** Strona, z której strona etykiety wygląda. */
export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Treść etykiety. */
  label: ReactNode;
  /** Strona wyświetlania. Domyślnie "top". */
  placement?: TooltipPlacement;
  /** Opóźnienie pojawienia się przy najechaniu, w ms. Domyślnie 300. */
  delay?: number;
  /** Treść wyzwalacza — zwykle przycisk lub ikona. */
  children?: ReactNode;
}

/** Tooltip — krótka etykieta podpowiedzi przy najechaniu lub focusie. */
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

  // Zwolnienie timera przy odmontowaniu.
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

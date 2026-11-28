import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './Scroller.css';

export type ScrollerOrientation = 'horizontal' | 'vertical' | 'both';
export type ScrollerScrollbars = 'always' | 'hover';

export interface ScrollerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Kierunki przewijania. Domyślnie "vertical". */
  orientation?: ScrollerOrientation;
  /** Paski: "always" — widoczne cały czas, "hover" — pokazują się po najechaniu lub focusie. Domyślnie "always". */
  scrollbars?: ScrollerScrollbars;
  /** Nazwa regionu dla czytników ekranu; włącza role="region". */
  label?: string;
  /** Wysokość kontenera — liczba px lub jednostka CSS. Bez niej wysokość pochodzi z otoczenia. */
  height?: number | string;
  /** Przewijana treść. */
  children?: ReactNode;
}

/**
 * Scroller (Scroll Area) — kontener przewijany z paskami w barwach systemu.
 * Natywne paski są tylko stylizowane (webkit + scrollbar-color), nigdy chowane,
 * więc dotyk i przeglądarki bez wsparcia zostają przy własnych paskach.
 * Region jest fokusowalny, żeby dało się go przewijać z klawiatury.
 */
export const Scroller = forwardRef<HTMLDivElement, ScrollerProps>(function Scroller(
  { orientation = 'vertical', scrollbars = 'always', label, height, className, style, children, ...rest },
  ref,
) {
  const classes = [
    'creu-scroller',
    `creu-scroller--${orientation}`,
    `creu-scroller--scrollbars-${scrollbars}`,
  ];
  if (className) classes.push(className);

  return (
    <div
      ref={ref}
      className={classes.join(' ')}
      role={label ? 'region' : undefined}
      aria-label={label}
      tabIndex={0}
      style={height != null ? { height, ...style } : style}
      {...rest}
    >
      {children}
    </div>
  );
});

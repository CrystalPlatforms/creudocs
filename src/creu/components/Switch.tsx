import { forwardRef, useRef, useState } from 'react';
import type { InputHTMLAttributes, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import './Switch.css';

export type SwitchSize = 'sm' | 'md' | 'lg';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Rozmiar. Domyślnie "md". */
  size?: SwitchSize;
  /** Wywoływane po zmianie stanu — z kliknięcia i z przeciągnięcia. */
  onCheckedChange?: (checked: boolean) => void;
  /** Etykieta obok przełącznika. */
  children?: ReactNode;
}

const sizeClass: Record<SwitchSize, string> = {
  sm: 'creu-switch--sm',
  md: 'creu-switch--md',
  lg: 'creu-switch--lg',
};

/** Ile px gałka przelatuje między brzegami — musi zgadzać się z CSS
 *  (szerokość toru minus ramki, padding i gałka). */
const TRAVEL: Record<SwitchSize, number> = { sm: 14, md: 18, lg: 22 };

/** Switch — płaski tor z obramowaniem; ON zalewa go akcentem.
 *  Klik przełącza natywnie, a przytrzymanie przeciąga gałkę za kursorem:
 *  pokręcenie ponad połowę drogi zmienia stan, powrót go przywraca.
 *  Pod spodem natywny checkbox, więc klawiatura i formularze zostają same. */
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
    // Flagę tłumienia klika czyścimy na nowy gest — nie zje zwykłego kliknięcia.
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
    if (cancelled || !drag.moved) return; // zwykły klik robi natywny click na label
    // Po realnym przeciągnięciu klik po puszczeniu nie może przełączyć drugi raz.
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

import { forwardRef, useState } from 'react';
import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { HitArea } from './hitarea';
import './Entity.css';

export type EntitySize = 'sm' | 'md';

export interface EntityProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** Nazwa obiektu. */
  name: ReactNode;
  /** Typ albo nadpis — mały tekst nad nazwą, np. "Project". */
  kicker?: ReactNode;
  /** Ikona w kafliku; svg dostaje rozmiar i kolor z Entity. */
  icon?: ReactNode;
  /** Avatar zamiast ikony — renderowany bez kaflika, zwykle Avatar. */
  avatar?: ReactNode;
  /** Dopisek za nazwą, np. liczba elementów albo data. */
  meta?: ReactNode;
  /** Slot akcji po prawej, np. IconButton z menu. */
  actions?: ReactNode;
  /** Rozmiar. Domyślnie "md". */
  size?: EntitySize;
  /** Adres — cała encja staje się linkiem. */
  href?: string;
  /** Klik — cała encja staje się klikalna. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Stan zaznaczenia — tryb kontrolowany (encja działa jak przełącznik). */
  selected?: boolean;
  /** Stan początkowy — tryb niekontrolowany. */
  defaultSelected?: boolean;
  /** Wywoływane po zmianie zaznaczenia. */
  onSelectedChange?: (selected: boolean) => void;
  /** Wyłącza interakcyjną encję. */
  disabled?: boolean;
  /** Dostępna nazwa klikalnego obszaru. Domyślnie nazwa, gdy jest tekstem, albo "Open". */
  actionLabel?: string;
}

/**
 * Entity — kompaktowa karta odniesienia do obiektu: ikona lub avatar, typ, nazwa,
 * meta, link albo akcje. Klikalna encja zostaje divem z rozciągniętym, niewidocznym
 * przyciskiem / linkiem, więc w `actions` mogą być inne przyciski.
 */
export const Entity = forwardRef<HTMLDivElement, EntityProps>(function Entity(
  {
    name,
    kicker,
    icon,
    avatar,
    meta,
    actions,
    size = 'md',
    href,
    onClick,
    selected,
    defaultSelected,
    onSelectedChange,
    disabled = false,
    actionLabel,
    className,
    children,
    ...rest
  },
  ref,
) {
  const [internalSelected, setInternalSelected] = useState(defaultSelected ?? false);
  const selectable = selected !== undefined || onSelectedChange !== undefined || defaultSelected !== undefined;
  const isSelected = selected ?? internalSelected;
  const clickable = href != null || onClick != null || selectable;

  const toggle = () => {
    if (!selectable) return;
    const next = !isSelected;
    setInternalSelected(next);
    onSelectedChange?.(next);
  };

  const handleClick: MouseEventHandler<HTMLElement> = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    toggle();
  };

  // Z tekstowej nazwy da się bezpiecznie zrobić etykietę; z elementu React nie.
  const label = actionLabel ?? (typeof name === 'string' ? name : 'Open');

  const classes = ['creu-entity', `creu-entity--${size}`];
  if (isSelected) classes.push('creu-entity--selected');
  if (clickable) classes.push('creu-entity--clickable');
  if (clickable && disabled) classes.push('creu-entity--disabled');
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} data-selected={isSelected || undefined} {...rest}>
      {clickable ? (
        <HitArea
          href={href}
          onClick={handleClick}
          disabled={disabled}
          pressed={selectable ? isSelected : undefined}
          current={href != null && !selectable ? isSelected : undefined}
          label={label}
        />
      ) : null}
      {icon != null ? <span className="creu-entity__icon">{icon}</span> : null}
      {avatar != null ? <span className="creu-entity__avatar">{avatar}</span> : null}
      <span className="creu-entity__text">
        {kicker != null ? <span className="creu-entity__kicker">{kicker}</span> : null}
        <span className="creu-entity__name">{name}</span>
      </span>
      {meta != null ? <span className="creu-entity__meta">{meta}</span> : null}
      {actions != null ? <span className="creu-entity__actions">{actions}</span> : null}
      {children}
    </div>
  );
});

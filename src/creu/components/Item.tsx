import { forwardRef, useContext, useState } from 'react';
import type { ElementType, HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { ListContext } from './List';
import { HitArea } from './hitarea';
import { IconChevronRight } from './icons';
import './Item.css';

export type ItemSize = 'sm' | 'md' | 'lg';

export interface ItemProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick'> {
  /** Element przed treścią: avatar, ikona albo miniatura. */
  leading?: ReactNode;
  /** Tytuł wiersza. */
  title: ReactNode;
  /** Opis pod tytułem. */
  description?: ReactNode;
  /** Dopisek przy tytule, wyrównany do prawej, np. czas albo status. */
  meta?: ReactNode;
  /** Slot za treścią: akcje, przełącznik, przyciski. */
  trailing?: ReactNode;
  /** Strzałka na końcu wiersza — sygnał, że wiersz prowadzi dalej. */
  chevron?: boolean;
  /** Adres — cały wiersz staje się linkiem. */
  href?: string;
  /** Klik — cały wiersz staje się klikalny. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Stan zaznaczenia — tryb kontrolowany (wiersz działa jak przełącznik). */
  selected?: boolean;
  /** Stan początkowy — tryb niekontrolowany. */
  defaultSelected?: boolean;
  /** Wywoływane po zmianie zaznaczenia. */
  onSelectedChange?: (selected: boolean) => void;
  /** Wyłącza wiersz. */
  disabled?: boolean;
  /** Gęstość. Domyślnie z List, a poza nią "md". */
  size?: ItemSize;
  /** Dostępna nazwa klikalnego obszaru. Domyślnie tytuł, gdy jest tekstem, albo "Open". */
  actionLabel?: string;
}

/**
 * Item — jeden wiersz listy: leading, tytuł z opisem i metą, trailing.
 * Wewnątrz List opakowuje się w <li>; poza nią jest zwykłym divem.
 * Klikalny wiersz zostaje divem z rozciągniętym, niewidocznym przyciskiem /
 * linkiem, więc w trailing mogą być inne przyciski.
 */
export const Item = forwardRef<HTMLElement, ItemProps>(function Item(
  {
    leading,
    title,
    description,
    meta,
    trailing,
    chevron = false,
    href,
    onClick,
    selected,
    defaultSelected,
    onSelectedChange,
    disabled = false,
    size,
    actionLabel,
    className,
    children,
    ...rest
  },
  ref,
) {
  const list = useContext(ListContext);
  const resolvedSize = size ?? list?.size ?? 'md';

  const [internalSelected, setInternalSelected] = useState(defaultSelected ?? false);
  const selectable = selected !== undefined || onSelectedChange !== undefined || defaultSelected !== undefined;
  const isSelected = selected ?? internalSelected;
  const clickable = href != null || onClick != null || selectable;

  // W liście wiersz jest <li>; poza nią zwykłym divem. Rzutowanie jak w Typography —
  // unia tagów nie daje się prosto typować z jednym refem.
  const Wrapper = (list ? 'li' : 'div') as ElementType;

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

  // Z nazwy tekstowej da się bezpiecznie zrobić etykietę; z elementu React nie.
  const label = actionLabel ?? (typeof title === 'string' ? title : 'Open');

  const classes = ['creu-item', `creu-item--${resolvedSize}`];
  // Klasa „w liście”: Lista decyduje o promiach skrajnych wierszy, samodzielny wiersz — o swoim.
  if (list) classes.push('creu-item--in-list');
  if (isSelected) classes.push('creu-item--selected');
  if (clickable) classes.push('creu-item--clickable');
  if (clickable && disabled) classes.push('creu-item--disabled');
  if (className) classes.push(className);

  return (
    <Wrapper
      ref={ref}
      className={classes.join(' ')}
      data-selected={isSelected || undefined}
      {...rest}
    >
      <div className="creu-item__root">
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
        {leading != null ? <span className="creu-item__leading">{leading}</span> : null}
        <span className="creu-item__content">
          <span className="creu-item__head">
            <span className="creu-item__title">{title}</span>
            {meta != null ? <span className="creu-item__meta">{meta}</span> : null}
          </span>
          {description != null ? <span className="creu-item__description">{description}</span> : null}
          {children}
        </span>
        {trailing != null ? <span className="creu-item__trailing">{trailing}</span> : null}
        {chevron ? (
          <span className="creu-item__chevron" aria-hidden="true">
            <IconChevronRight />
          </span>
        ) : null}
      </div>
    </Wrapper>
  );
});

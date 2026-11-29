import { Children, forwardRef } from 'react';
import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { Separator } from './Separator';
import { spaceClass } from './space';
import type { CreuSpace } from './space';
import './Stack.css';

export type StackDirection = 'row' | 'column';
export type StackAlignItems = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type StackJustifyContent = 'start' | 'center' | 'end' | 'between';

export interface StackProps extends HTMLAttributes<HTMLElement> {
  /** Element wyjściowy, np. "ul" (dzieci wtedy jako <li>). Domyślnie "div". */
  as?: ElementType;
  /** Kierunek układu. Domyślnie "column". */
  direction?: StackDirection;
  /** Odwraca porządek wizualny (kolejność w DOM — także dla czytników — zostaje bez zmian). */
  reverse?: boolean;
  /** Odstęp między dziećmi. Domyślnie "md". */
  gap?: CreuSpace;
  /** Wyrównanie w osi poprzecznej (align-items). Domyślnie "stretch". */
  align?: StackAlignItems;
  /** Rozmieszczenie w osi głównej (justify-content). Domyślnie "start". */
  justify?: StackJustifyContent;
  /** Zawijanie do kolejnego wiersza (dla direction="row"). */
  wrap?: boolean;
  /** Separator między dziećmi: true daje Separator w kierunku układu, węzeł — własny. */
  divider?: boolean | ReactNode;
  /** Dzieci — jeden element Stacka każde. */
  children?: ReactNode;
}

const alignClass: Record<StackAlignItems, string> = {
  start: 'creu-stack--align-start',
  center: 'creu-stack--align-center',
  end: 'creu-stack--align-end',
  stretch: 'creu-stack--align-stretch',
  baseline: 'creu-stack--align-baseline',
};

const justifyClass: Record<StackJustifyContent, string> = {
  start: 'creu-stack--justify-start',
  center: 'creu-stack--justify-center',
  end: 'creu-stack--justify-end',
  between: 'creu-stack--justify-between',
};

/**
 * Stack — układ w jednym kierunku (flex). Dzieci mogą się kurczyć (min-width: 0),
 * więc tekst w nich daje się uciąć wielokropkiem zamiast wychodzić poza kontener.
 */
export const Stack = forwardRef<HTMLElement, StackProps>(function Stack(
  {
    as,
    direction = 'column',
    reverse = false,
    gap = 'md',
    align = 'stretch',
    justify = 'start',
    wrap = false,
    divider,
    className,
    children,
    ...rest
  },
  ref,
) {
  // Unia tagów nie typuje się prosto z jednym refem — rzutowanie jak w Item i Typography.
  const Tag = (as ?? 'div') as ElementType;
  // W liście separator też musi być <li>, żeby HTML został poprawny; lista gubi znaki wypunktowania.
  const isList = as === 'ul' || as === 'ol';
  const DividerTag = (isList ? 'li' : 'div') as ElementType;

  const classes = ['creu-stack', `creu-stack--${direction}${reverse ? '-reverse' : ''}`];
  classes.push(spaceClass('stack', 'gap', gap), alignClass[align], justifyClass[justify]);
  if (wrap) classes.push('creu-stack--wrap');
  if (isList) classes.push('creu-stack--list');
  if (className) classes.push(className);

  const items = Children.toArray(children);
  const hasDivider = divider != null && divider !== false && items.length > 1;

  const content: ReactNode[] = [];
  items.forEach((child, index) => {
    if (index > 0 && hasDivider) {
      content.push(
        <DividerTag key={`divider-${index}`} className="creu-stack__divider">
          {divider === true ? (
            <Separator orientation={direction === 'row' ? 'vertical' : 'horizontal'} />
          ) : (
            divider
          )}
        </DividerTag>,
      );
    }
    content.push(child);
  });

  return (
    <Tag ref={ref} className={classes.join(' ')} {...rest}>
      {content}
    </Tag>
  );
});

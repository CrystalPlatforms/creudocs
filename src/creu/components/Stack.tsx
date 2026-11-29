// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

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
  /** Underlying element, e.g. "ul" (children then rendered as <li>). Defaults to "div". */
  as?: ElementType;
  /** Layout direction. Defaults to "column". */
  direction?: StackDirection;
  /** Reverses the visual order (DOM order — and thus screen readers — stays unchanged). */
  reverse?: boolean;
  /** Gap between children. Defaults to "md". */
  gap?: CreuSpace;
  /** Alignment on the cross axis (align-items). Defaults to "stretch". */
  align?: StackAlignItems;
  /** Distribution along the main axis (justify-content). Defaults to "start". */
  justify?: StackJustifyContent;
  /** Wraps onto the next line (for direction="row"). */
  wrap?: boolean;
  /** Separator between children: true renders a Separator along the layout direction, a node renders itself. */
  divider?: boolean | ReactNode;
  /** Children — each a direct Stack element. */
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
 * Stack — single-direction layout (flex). Children can shrink (min-width: 0),
 * so text inside them can be truncated with an ellipsis instead of overflowing the container.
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
  // The tag union doesn't type cleanly with a single ref — cast as in Item and Typography.
  const Tag = (as ?? 'div') as ElementType;
  // In a list the divider must also be an <li> for the HTML to stay valid; the list loses its bullet markers.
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

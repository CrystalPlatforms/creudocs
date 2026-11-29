// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import './AspectRatio.css';

export interface AspectRatioProps extends HTMLAttributes<HTMLDivElement> {
  /** Width-to-height ratio: a number (1.5) or CSS notation ("16 / 9"). Defaults to 16 / 9. */
  ratio?: number | string;
  /** Width constraint — a px number or CSS unit. Defaults to 100% of the container. */
  maxWidth?: number | string;
  /** Content filling the frame. */
  children?: ReactNode;
}

/** Aspect Ratio — frame with a fixed ratio, as wide as its container;
 *  content (img, Image, any block) fills it without changing the layout. */
export const AspectRatio = forwardRef<HTMLDivElement, AspectRatioProps>(function AspectRatio(
  { ratio = 16 / 9, maxWidth, className, style, children, ...rest },
  ref,
) {
  const classes = ['creu-aspect-ratio'];
  if (className) classes.push(className);

  const rootStyle: CSSProperties = { aspectRatio: ratio, maxWidth, ...style };

  return (
    <div ref={ref} className={classes.join(' ')} style={rootStyle} {...rest}>
      <div className="creu-aspect-ratio__content">{children}</div>
    </div>
  );
});

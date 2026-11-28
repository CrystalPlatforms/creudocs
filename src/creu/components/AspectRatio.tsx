import { forwardRef } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import './AspectRatio.css';

export interface AspectRatioProps extends HTMLAttributes<HTMLDivElement> {
  /** Proporcje szerokości do wysokości: liczba (1.5) albo zapis CSS ("16 / 9"). Domyślnie 16 / 9. */
  ratio?: number | string;
  /** Ograniczenie szerokości — liczba px lub jednostka CSS. Domyślnie 100% kontenera. */
  maxWidth?: number | string;
  /** Treść wypełniająca klatkę. */
  children?: ReactNode;
}

/** Aspect Ratio — klatka o stałych proporcjach, szeroka na tyle, ile kontener;
 *  treść (img, Image, dowolny blok) wypełnia ją bez zmiany układu. */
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

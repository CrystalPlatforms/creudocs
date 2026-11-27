import type { HTMLAttributes } from 'react';
import './Skeleton.css';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Szerokość bloku — liczba px lub jednostka CSS. Domyślnie "100%". */
  width?: number | string;
  /** Wysokość bloku w px. Domyślnie 12. */
  height?: number;
  /** Kształt kółka — avatar/ikona; szerokość = wysokość. Domyślnie false. */
  circle?: boolean;
}

/** Skeleton — migający blok zastępujący treść w trakcie ładowania. */
export const Skeleton = function Skeleton({
  width = '100%',
  height = 12,
  circle = false,
  className,
  ...rest
}: SkeletonProps) {
  const classes = ['creu-skeleton'];
  if (circle) classes.push('creu-skeleton--circle');
  if (className) classes.push(className);

  return (
    <div
      aria-hidden="true"
      className={classes.join(' ')}
      style={circle ? { width: height, height } : { width, height }}
      {...rest}
    />
  );
};

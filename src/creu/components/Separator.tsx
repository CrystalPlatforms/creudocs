import type { HTMLAttributes } from 'react';
import './Separator.css';

export type SeparatorOrientation = 'horizontal' | 'vertical';

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** Line direction. Defaults to "horizontal". */
  orientation?: SeparatorOrientation;
}

const orientationClass: Record<SeparatorOrientation, string> = {
  horizontal: 'creu-separator--horizontal',
  vertical: 'creu-separator--vertical',
};

export function Separator({
  orientation = 'horizontal',
  className,
  ...rest
}: SeparatorProps) {
  const classes = ['creu-separator', orientationClass[orientation]];
  if (className) classes.push(className);

  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={classes.join(' ')}
      {...rest}
    />
  );
}

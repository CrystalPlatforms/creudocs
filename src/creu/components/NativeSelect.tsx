// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { SelectHTMLAttributes, ReactNode } from 'react';
import './NativeSelect.css';

export type NativeSelectSize = 'sm' | 'md' | 'lg';

export interface NativeSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /** Size. Defaults to "md". */
  size?: NativeSelectSize;
  /** Error state. */
  invalid?: boolean;
  /** Options — option and optgroup elements. */
  children?: ReactNode;
}

const sizeClass: Record<NativeSelectSize, string> = {
  sm: 'creu-native-select--sm',
  md: 'creu-native-select--md',
  lg: 'creu-native-select--lg',
};

/** Native select in Creu styling — flat bordered field, chevron drawn
 *  by the library. Behavior, keyboard and form integration 100% native. */
export const NativeSelect = forwardRef<HTMLSelectElement, NativeSelectProps>(function NativeSelect(
  { size = 'md', invalid, className, children, ...rest },
  ref,
) {
  const classes = ['creu-native-select', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <div className={classes.join(' ')} data-invalid={invalid || undefined}>
      <select ref={ref} className="creu-native-select__control" {...rest}>
        {children}
      </select>
      <svg
        className="creu-native-select__chevron"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 6l4 4 4-4" />
      </svg>
    </div>
  );
});

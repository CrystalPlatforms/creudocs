import { forwardRef } from 'react';
import type { SelectHTMLAttributes, ReactNode } from 'react';
import './NativeSelect.css';

export type NativeSelectSize = 'sm' | 'md' | 'lg';

export interface NativeSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /** Rozmiar. Domyślnie "md". */
  size?: NativeSelectSize;
  /** Stan błędu. */
  invalid?: boolean;
  /** Opcje — elementy option i optgroup. */
  children?: ReactNode;
}

const sizeClass: Record<NativeSelectSize, string> = {
  sm: 'creu-native-select--sm',
  md: 'creu-native-select--md',
  lg: 'creu-native-select--lg',
};

/** Natywny select w stroju Creu — płaskie pole z ramką, strzałka rysowana
 *  w bibliotece. Zachowanie, klawiatura i formularze w 100% natywne. */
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
